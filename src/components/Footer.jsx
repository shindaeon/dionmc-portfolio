export default function Footer() {
      const year = new Date().getFullYear();
      return (
            <footer className="text-light text-center px-3 pt-3 pb-5">
                  <p className="mb-0">© {year} Dion Mark N. Corales. All rights reserved.</p>
                  <div className="pb-4 mb-5"></div>
            </footer>
      );
}