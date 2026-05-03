import { Link } from 'react-router';

export default function Footer() {
  return (
    <footer className="w-full mt-auto bg-[#f5f5f7] border-t border-[#d2d2d7]">
      <div className="max-w-[980px] mx-auto px-4 py-10 flex flex-col gap-4">
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-normal leading-relaxed text-[#6e6e73]">
          <Link to="#" className="hover:underline hover:text-[#1d1d1f] transition-colors duration-200">Privacy Policy</Link>
          <Link to="#" className="hover:underline hover:text-[#1d1d1f] transition-colors duration-200">Terms of Use</Link>
          <Link to="#" className="hover:underline hover:text-[#1d1d1f] transition-colors duration-200">Sales and Refunds</Link>
          <Link to="#" className="hover:underline hover:text-[#1d1d1f] transition-colors duration-200">Legal</Link>
          <Link to="#" className="hover:underline hover:text-[#1d1d1f] transition-colors duration-200">Site Map</Link>
        </div>
        <p className="text-xs font-normal leading-relaxed text-[#6e6e73]">
          Copyright © 2024 Apple Inc. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
