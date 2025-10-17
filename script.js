
    <script>
        // Sample book data
        const books = [
            { id: 1, title: "The Great Adventure", author: "John Smith", category: "Fiction", rating: 4.5, available: true, cover: "https://picsum.photos/seed/book1/200/300.jpg", year: 2023, isbn: "978-0-123456-78-9" },
            { id: 2, title: "Science Today", author: "Dr. Sarah Johnson", category: "Science", rating: 4.8, available: true, cover: "https://picsum.photos/seed/book2/200/300.jpg", year: 2024, isbn: "978-0-987654-32-1" },
            { id: 3, title: "History Uncovered", author: "Michael Brown", category: "History", rating: 4.2, available: false, cover: "https://picsum.photos/seed/book3/200/300.jpg", year: 2023, isbn: "978-0-555666-77-8" },
            { id: 4, title: "Children's Tales", author: "Emma Wilson", category: "Children", rating: 4.9, available: true, cover: "https://picsum.photos/seed/book4/200/300.jpg", year: 2024, isbn: "978-0-111222-33-4" },
            { id: 5, title: "Digital Revolution", author: "Alex Chen", category: "Technology", rating: 4.6, available: true, cover: "https://picsum.photos/seed/book5/200/300.jpg", year: 2024, isbn: "978-0-999888-77-6" },
            { id: 6, title: "Mystery at Midnight", author: "Laura Davis", category: "Mystery", rating: 4.7, available: false, cover: "https://picsum.photos/seed/book6/200/300.jpg", year: 2023, isbn: "978-0-444555-66-7" },
            { id: 7, title: "Cooking Masterclass", author: "Chef Marco", category: "Cooking", rating: 4.4, available: true, cover: "https://picsum.photos/seed/book7/200/300.jpg", year: 2024, isbn: "978-0-777666-55-4" },
            { id: 8, title: "Art & Design", author: "Sophie Turner", category: "Art", rating: 4.8, available: true, cover: "https://picsum.photos/seed/book8/200/300.jpg", year: 2023, isbn: "978-0-222333-44-5" }
        ];

        let currentFilter = 'all';
        let displayedBooks = 8;

        // Initialize the page
        document.addEventListener('DOMContentLoaded', function() {
            loadBooks();
            updateStats();
        });

        // Load books into the grid
        function loadBooks(filter = 'all') {
            const grid = document.getElementById('booksGrid');
            grid.innerHTML = '';
            
            let filteredBooks = books;
            if (filter === 'new') {
                filteredBooks = books.filter(book => book.year === 2024);
            } else if (filter === 'popular') {
                filteredBooks = books.filter(book => book.rating >= 4.5);
            } else if (filter === 'recommended') {
                filteredBooks = books.filter(book => book.rating >= 4.6);
            }
            
            filteredBooks.slice(0, displayedBooks).forEach(book => {
                const bookCard = createBookCard(book);
                grid.appendChild(bookCard);
            });
        }

        // Create book card element
        function createBookCard(book) {
            const card = document.createElement('div');
            card.className = 'book-card bg-white rounded-xl overflow-hidden shadow-lg cursor-pointer';
            card.innerHTML = `
                <div class="relative">
                    <img src="${book.cover}" alt="${book.title}" class="w-full h-64 object-cover">
                    ${book.available ? 
                        '<span class="absolute top-2 right-2 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">Available</span>' :
                        '<span class="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold">Borrowed</span>'
                    }
                </div>
                <div class="p-4">
                    <h3 class="font-bold text-lg text-gray-800 mb-1">${book.title}</h3>
                    <p class="text-gray-600 text-sm mb-2">by ${book.author}</p>
                    <div class="flex items-center justify-between mb-3">
                        <span class="text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded">${book.category}</span>
                        <div class="flex items-center">
                            <i class="fas fa-star text-yellow-400 text-xs"></i>
                            <span class="text-sm text-gray-600 ml-1">${book.rating}</span>
                        </div>
                    </div>
                    <button onclick="borrowBook(${book.id})" class="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition text-sm font-semibold ${!book.available ? 'opacity-50 cursor-not-allowed' : ''}" ${!book.available ? 'disabled' : ''}>
                        ${book.available ? 'Borrow Book' : 'Not Available'}
                    </button>
                </div>
            `;
            return card;
        }

        // Filter books
        function filterBooks(filter) {
            currentFilter = filter;
            displayedBooks = 8;
            
            // Update tab styles
            document.querySelectorAll('.category-tab').forEach(tab => {
                tab.classList.remove('tab-active');
            });
            event.target.classList.add('tab-active');
            
            loadBooks(filter);
        }

        // Load more books
        function loadMoreBooks() {
            displayedBooks += 4;
            loadBooks(currentFilter);
        }

        // Borrow book
        function borrowBook(bookId) {
            const book = books.find(b => b.id === bookId);
            if (book && book.available) {
                book.available = false;
                loadBooks(currentFilter);
                showToast(`"${book.title}" has been borrowed successfully!`);
            }
        }

        // Search catalog
        function searchCatalog() {
            const searchTerm = document.getElementById('heroSearch').value.toLowerCase();
            const category = document.getElementById('categoryFilter').value;
            
            if (searchTerm || category) {
                let filteredBooks = books;
                
                if (searchTerm) {
                    filteredBooks = filteredBooks.filter(book => 
                        book.title.toLowerCase().includes(searchTerm) ||
                        book.author.toLowerCase().includes(searchTerm)
                    );
                }
                
                if (category) {
                    filteredBooks = filteredBooks.filter(book => 
                        book.category.toLowerCase() === category
                    );
                }
                
                const grid = document.getElementById('booksGrid');
                grid.innerHTML = '';
                
                if (filteredBooks.length === 0) {
                    grid.innerHTML = '<div class="col-span-full text-center py-8 text-gray-600">No books found matching your search.</div>';
                } else {
                    filteredBooks.forEach(book => {
                        const bookCard = createBookCard(book);
                        grid.appendChild(bookCard);
                    });
                }
                
                // Scroll to catalog section
                document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
            }
        }

        // Toggle search bar
        function toggleSearch() {
            const searchBar = document.getElementById('searchBar');
            searchBar.classList.toggle('hidden');
            if (!searchBar.classList.contains('hidden')) {
                document.getElementById('globalSearch').focus();
            }
        }

        // Perform global search
        function performSearch() {
            const searchTerm = document.getElementById('globalSearch').value;
            if (searchTerm) {
                document.getElementById('heroSearch').value = searchTerm;
                searchCatalog();
                toggleSearch();
            }
        }

        // Register for event
        function registerEvent(eventName) {
            showToast(`Successfully registered for "${eventName}"!`);
        }

        // Toggle mobile menu
        function toggleMobileMenu() {
            const menu = document.getElementById('mobileMenu');
            menu.classList.toggle('hidden');
        }

        // Open login modal
        function openLoginModal() {
            document.getElementById('loginModal').classList.remove('hidden');
        }

        // Close login modal
        function closeLoginModal() {
            document.getElementById('loginModal').classList.add('hidden');
        }

        // Handle login
        function handleLogin(event) {
            event.preventDefault();
            closeLoginModal();
            showToast('Login successful! Welcome back.');
        }

        // Submit contact form
        function submitContactForm(event) {
            event.preventDefault();
            showToast('Message sent successfully! We\'ll get back to you soon.');
            event.target.reset();
        }

        // Subscribe to newsletter
        function subscribeNewsletter(event) {
            event.preventDefault();
            showToast('Successfully subscribed to newsletter!');
            event.target.reset();
        }

        // Show toast notification
        function showToast(message) {
            const toast = document.getElementById('toast');
            const toastMessage = document.getElementById('toastMessage');
            toastMessage.textContent = message;
            toast.classList.remove('hidden');
            toast.classList.add('translate-y-0');
            
            setTimeout(() => {
                toast.classList.add('hidden');
            }, 3000);
        }

        // Update stats (simulated)
        function updateStats() {
            // Simulate real-time updates
            setInterval(() => {
                const borrowedElement = document.querySelector('.fa-book-reader').parentElement.nextElementSibling;
                const currentBorrowed = parseInt(borrowedElement.textContent.replace(',', ''));
                borrowedElement.textContent = (currentBorrowed + Math.floor(Math.random() * 5)).toLocaleString();
            }, 10000);
        }

        // Smooth scroll for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    // Close mobile menu if open
                    document.getElementById('mobileMenu').classList.add('hidden');
                }
            });
        });

        // Add keyboard shortcuts
        document.addEventListener('keydown', function(e) {
            // Ctrl/Cmd + K for search
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                toggleSearch();
            }
            // Escape to close modals
            if (e.key === 'Escape') {
                closeLoginModal();
                document.getElementById('searchBar').classList.add('hidden');
            }
        });
    </script>