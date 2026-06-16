import myImage from './VSIT.jpg';

const Header = () => {
  return (
    <header className="header">
      {/* Logo */}
      <div className="logo">
        <img src={myImage} alt="VSIT Logo" height={50} />
      </div>

      {/* Text Content */}
      <div className="header-content">
        <h1 className="header-title">Vidyalankar School of Information Technology</h1>
        <h2 className="header-hindi">विद्यालंकर स्कूल ऑफ इन्फॉर्मेशन टेक्नॉलॉजी</h2>
      </div>
    </header>
  );
};

export default Header;
