export default function Pills({ data }) {
  return data ? (
    <>
      <span className="badge bg-primary fs-6 text-light me-2 mb-1">
        <strong>{data}</strong>
      </span>
    </>
  ) : (
    ""
  );
}
