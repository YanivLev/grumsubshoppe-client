import { Metadata } from "next";
import { notFound } from "next/navigation";
import getItemById from "@/app/actions/item/get-item";
import getItemGroupById from "@/app/actions/item/get-item-group";
import { getModifierGroups, getModifiers } from "@/app/actions/item/get-modifiers";
import { IItem } from "@/app/common/interfaces/item.interface";
import { IModifierGroup } from "@/app/common/interfaces/modifier.interface";
import SubCustomizer from '@/app/components/organisms/SubCustomizer';

type PageProps = {
  params: Promise<{ 'item-slug': string }>;
  searchParams: Promise<{ id: string; edit?: string }>;
};

// The id in the URL is either a standalone item or an item group (e.g. Half/Whole Turkey).
// Try it as an item first; if that fails, load it as a group and default to its first variation.
async function loadItem(id: string): Promise<{ name: string; variations: IItem[] }> {
  try {
    const item = await getItemById(id);
    return { name: item.name, variations: [item] };
  } catch {
    const group = await getItemGroupById(id);
    const variations = group.items?.elements ?? [];
    if (variations.length === 0) notFound();
    return { name: group.name, variations };
  }
}

// Fetch the item's modifier groups, then the modifiers inside each group.
async function loadModifierGroups(id: string): Promise<IModifierGroup[]> {
  const groups: IModifierGroup[] = await getModifierGroups(id);
  return Promise.all(
    groups.map(async (group) => {
      const modifiers = await getModifiers(group.id);
      return { ...group, modifiers: { elements: modifiers } };
    })
  );
}

async function loadModifiersByVariation(variations: IItem[]): Promise<Record<string, IModifierGroup[]>> {
  const entries = await Promise.all(
    variations.map(async (variation) => {
      const groups = await loadModifierGroups(variation.id);
      return [variation.id, groups] as const;
    })
  );
  return Object.fromEntries(entries);
}


export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const { id } = await searchParams;
  const { name } = await loadItem(id);
  return { title: `${name} | Grums Subshoppe` };
}

export default async function EditSubPage({ params, searchParams }: PageProps) {
  const { 'item-slug': slug } = await params;
  const { id, edit: editCartItemId } = await searchParams;

  const { name, variations } = await loadItem(id);
  const modifiersByVariation = await loadModifiersByVariation(variations);

  return (
    <main className="max-w-7xl mx-auto px-6 py-10">
      <SubCustomizer
        name={name}
        variations={variations}
        modifiersByVariation={modifiersByVariation}
        itemPath={`/${slug}?id=${id}`}
        editCartItemId={editCartItemId}
      />
    </main>
  );
}
