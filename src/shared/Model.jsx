export default function Model ({closeModel}) {
  return (
    <div className="parent-model">
      <form className={`model`}>
        <div
          className="close"
          onClick={() => {
            closeModel();
          }}>X</div>

        {/* <input
          onChange={(eo) => {
            setResetPassword(eo.target.value);
          }}
          type="email"
          placeholder="Email"
          required/>

        <button
          onClick={(eo) => {
            resetPassBTN(eo);
          }}>
          Reset Password
        </button>

        {reset && (
          <p className="reset-email">
            please check your email to reset password
          </p>
        )} */}
      </form>
    </div> 
  );
}

