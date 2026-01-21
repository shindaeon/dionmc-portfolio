export default function Offcanvas(props) {
  return (
    <>
      <div
        class="offcanvas offcanvas-start bg-dark"
        tabindex="-1"
        id={props.offID}
        aria-labelledby={props.ariaLabelID}
      >
        <div class="offcanvas-header text-secondary">
          <h4 class="offcanvas-title" id={props.ariaLabelID}>
            {props.title}
          </h4>
          <button
            type="button"
            class="btn-close btn-close-white"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div class="offcanvas-body text-light">{props.children}</div>
      </div>
    </>
  );
}
