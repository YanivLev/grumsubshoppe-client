import { AdminInfo } from '@/app/common/hooks/use-admin';

type AdminBadgeProps = {
  admin: AdminInfo;
  compact?: boolean; 
};

export default function AdminBadge({ admin, compact = false }: AdminBadgeProps) {
  return (
    <div className="flex items-center gap-2">
      <form method="POST" action="/api/auth/clover/logout">
        <button
          type="submit"
          aria-label="Log out"
          title="Log out"
          className="cursor-pointer rounded-full border border-gray-500 lg:border-gray-300 hover:bg-gray-50 w-10 h-10 flex items-center justify-center transition-colors"
        >
          <i className="bx bx-log-out text-xl leading-[0]" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}