const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="app-footer">
      <p>&copy; {currentYear} Task Manager. Built with React & TypeScript.</p>
    </footer>
  );
};

export default Footer;
