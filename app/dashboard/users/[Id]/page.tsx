type Props = {
  // In this Next.js version `params` can be a Promise that must be awaited.
  params: Promise<{ Id: string }>;
};

const usersDetails = async ({ params }: Props) => {
  // Await params to access the dynamic segment. Key is `Id` because folder is [Id].
  const { Id } = await params;

  return (
    <div>
      <h1 className="text-amber-50">Showing Details for user #{Id}</h1>
    </div>
  );
};

export default usersDetails;
