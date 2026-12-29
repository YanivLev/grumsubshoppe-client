import { IItem } from './item.interface';
import { IItemGroup } from './item-group.interface';

export type MenuCard = IItem | IItemGroup;

export interface IMenuSection {
    id: string,
    name: string,
    cards: MenuCard[];
}