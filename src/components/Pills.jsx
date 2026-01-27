export default function Pills({ iconClass, data, iconPng }) {
  const iconCss = iconClass ? <i className={iconClass + " me-2"}></i> : null;
  const iconPngElement = iconPng ? <img src={iconPng} alt="" className="img-fluid me-2" width="32" height="32" /> : null;
  return data ? (
    <>
      <span className="animate__rollIn d-inline-block badge bg-primary fs-6 text-light me-2 mb-1">
        {iconPngElement}
        {iconCss}
        <strong>{data}</strong>
      </span>
    </>
  ) : (
    ""
  );
}
