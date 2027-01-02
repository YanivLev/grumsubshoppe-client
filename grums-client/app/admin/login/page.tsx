type Props = {
    searchParams: Promise<{ error?: string }>;
  };

const ERROR_MESSAGES: Record<string, string> = {
  invalid_state: 'Your login session expired. Please try again.',
  missing_params: 'Something went wrong with Clover. Please try again.',
  login_failed: "You don't have access, or the login failed.",
};

export default async function AdminLoginPage({ searchParams }: Props) {
  const { error } = await searchParams;
  const message = error ? (ERROR_MESSAGES[error] ?? 'Something went wrong, please try again.') : null;

  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-full max-w-sm bg-gray-100 rounded-[2rem] shadow-md p-8 flex flex-col items-center text-center gap-6">

        <div>
          <h1 className="text-2xl font-black uppercase italic">Admin</h1>
          <p className="text-sm text-gray-500 mt-1">Sign in with your Clover account</p>
        </div>

        {message && (
          <p className="w-full text-sm text-black bg-gradient-to-r from-red-500 to-red-400 border border-red-200 rounded-xl px-4 py-3">
            {message}
          </p>
        )}

        <a
          href="/api/auth/clover/login"
          className="w-full bg-black text-white py-4 rounded-full font-bold hover:bg-gray-800 transition-colors"
        >
          Log in with Clover
        </a>
      </div>
    </div>
  );
}