export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-16">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <h3 className="text-2xl font-bold mb-4 bg-clip-text text-transparent bg-linear-to-r from-orange-500 to-pink-500">Nano Banana</h3>
                    <p className="text-gray-400">The future of fresh juice is here. Experience the difference today.</p>
                </div>
                <div>
                    <h4 className="text-lg font-semibold mb-4">Shop</h4>
                    <ul className="space-y-2 text-gray-400">
                        <li><a href="#" className="hover:text-white transition-colors">All Flavors</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Bundles</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Subscriptions</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-lg font-semibold mb-4">Support</h4>
                    <ul className="space-y-2 text-gray-400">
                        <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Shipping</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-lg font-semibold mb-4">Stay Fresh</h4>
                    <p className="text-gray-400 mb-4">Subscribe for updates and exclusive offers.</p>
                    <form className="flex gap-2">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="bg-gray-800 text-white px-4 py-2 rounded-l-md focus:outline-none focus:ring-1 focus:ring-orange-500 w-full"
                        />
                        <button className="bg-orange-500 px-4 py-2 rounded-r-md font-semibold hover:bg-orange-600 transition-colors">
                            Join
                        </button>
                    </form>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
                © {new Date().getFullYear()} Nano Banana. All rights reserved.
            </div>
        </footer>
    );
}
