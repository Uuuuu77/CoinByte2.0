import "../../styles/DemoNotice.css";

const DemoNotice = () => {
  return (
    <aside className="demo-notice" aria-label="Demo notice">
      <p>
        <strong className="demo-notice-label">Demo</strong> Wallet and trading
        actions on this page are a prototype. They do not move real money.
      </p>
    </aside>
  );
};

export default DemoNotice;
