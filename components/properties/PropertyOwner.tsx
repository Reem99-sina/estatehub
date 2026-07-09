import Image from "next/image";

interface Props {
  owner?: {
    name: string;
    avatar: string;
  };
}

export default function PropertyOwner({ owner }: Props) {
  return (
    <section className="rounded-xl  p-6 flex items-center gap-5 text-white">
      {owner && (
        <Image
          src={process.env.NEXT_PUBLIC_API_URL+owner?.avatar}
          alt={owner?.name}
          width={70}
          height={70}
          className="rounded-full"
        />
      )}

      <div>
        <h3 className="font-semibold text-xl">{owner?.name}</h3>

        <p className="text-muted-foreground">Verified Agent</p>
      </div>
    </section>
  );
}
