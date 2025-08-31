import {
  FaFacebookF,
  FaInstagram,
  FaGithub,
  FaYoutube,
  FaTwitter,
} from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="bg-aquawhite text-gray-300">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col items-start sm:items-center text-left sm:text-center space-y-6">
          <img src="hlogo.png" alt="Logo" className="h-8" />
          <p className="max-w-xl text-sm text-black">
            Making the world a better place through constructing elegant hierarchies.
          </p>
          <div className="flex space-x-6 text-xl text-gray-400 text-black">
            <a href="/"><FaFacebookF /></a>
            <a href="/"><FaInstagram /></a>
            <a href="/"><FaTwitter /></a>
            <a href="/"><FaGithub /></a>
            <a href="/"><FaYoutube /></a>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-10 text-sm">
          <div>
            <h4 className="text-black font-semibold mb-4">Solutions</h4>
            <ul className="space-y-2 text-black">
              <li><a href="/">Marketing</a></li>
              <li><a href="/">Analytics</a></li>
              <li><a href="/">Automation</a></li>
              <li><a href="/">Commerce</a></li>
              <li><a href="/">Insights</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-black font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-black">
              <li><a href="/">Submit ticket</a></li>
              <li><a href="/">Documentation</a></li>
              <li><a href="/">Guides</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-black font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-black">
              <li><a href="/">About</a></li>
              <li><a href="/">Blog</a></li>
              <li><a href="/">Jobs</a></li>
              <li><a href="/">Press</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-black font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-black">
              <li><a href="/" >Terms of service</a></li>
              <li><a href="/">Privacy policy</a></li>
              <li><a href="/">License</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
