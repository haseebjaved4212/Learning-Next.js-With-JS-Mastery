const usersDetails = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  return (
    <div>
      <h1 className="text-amber-50">Showing Details for user #{id}</h1>
    </div>
  );
};

export default usersDetails;
