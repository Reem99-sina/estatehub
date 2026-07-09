interface Props {
  description?: string;
}

export default function PropertyDescription({
  description,
}: Props) {
  return (
    <section className="space-y-3 text-white">
      <h2 className="text-2xl font-semibold">
        About this property
      </h2>

      <p className="leading-8 ">
        {description}
      </p>
    </section>
  );
}