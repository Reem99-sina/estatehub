import { PropertyDetail } from "@/components/properties/propertyDetail";

export default async function PropertiesById({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans">
      <PropertyDetail id={id} admin={false}/>
    </div>
  );
}
