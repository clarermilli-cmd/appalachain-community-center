import { Link } from "react-router-dom";

// Keep in sync with Contact.tsx.

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-brand">
          <h2>Appalachian Community Center</h2>
          <p className="mb-0">
            Creating opportunities, providing support, and bringing people
            together.
          </p>
        </div>
        <p className="footer-bottom mb-0">
          &copy; {new Date().getFullYear()} Appalachian Aid Corporation. All
          rights reserved.
        </p>
      </div>
    </footer>
  );
}
