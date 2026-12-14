import Link from 'next/link';

const linkClass = 'px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 dark:text-(--body-text) dark:hover:text-white dark:hover:bg-(--badge) max-[380px]:px-2';

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 dark:bg-(--surface)">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <Link href="/" className="text-xl font-bold text-gray-800 dark:text-(--heading)">
                Home
              </Link>
            </div>
            <div className="ml-10 flex items-center space-x-4 max-[380px]:ml-4 max-[380px]:space-x-2">
              <Link 
                href="/blog" 
                className={linkClass}
              >
                Blog
              </Link> 
              <Link 
                href="/RadostinPetrovCV.pdf" 
                className={linkClass}
                target="_blank"
                rel="noopener noreferrer"
              >
                CV
              </Link>
              <Link 
                href="/chess" 
                className={linkClass}
              >
                Chess
              </Link>
                <Link 
                href="/music" 
                className={linkClass}
              >
                Music
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}