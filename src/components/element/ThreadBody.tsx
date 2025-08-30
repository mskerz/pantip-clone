interface ThreadBodyProps {
  body: string;
}

export default function ThreadBody({ body }: ThreadBodyProps) {
  return (
    <div
      className="prose max-w-full"
      dangerouslySetInnerHTML={{ __html: body }}
    />
  );
}
