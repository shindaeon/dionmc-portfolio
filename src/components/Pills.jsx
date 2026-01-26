export default function Pills({ iconClass, data }) {
  const icon = iconClass ? <i className={iconClass + " me-2"}></i> : null;
  return data ? (
    <>
      <span className="animate__rollIn d-inline-block badge bg-primary fs-6 text-light me-2 mb-1">
        {icon}
        <strong>{data}</strong>
      </span>
    </>
  ) : (
    ""
  );
}
