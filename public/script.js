const API_URL = '/api/blogs';
let currentBlogId = null;

// Load blogs on page load
document.addEventListener('DOMContentLoaded', () => {
    loadBlogs();
    setupEventListeners();
});

function setupEventListeners() {
    document.getElementById('createForm').addEventListener('submit', createBlog);
    document.getElementById('updateForm').addEventListener('submit', updateBlog);
}

// CREATE Blog
async function createBlog(e) {
    e.preventDefault();

    const title = document.getElementById('title').value.trim();
    const body = document.getElementById('body').value.trim();
    const author = document.getElementById('author').value.trim();

    if (!title || !body) {
        showNotification('Title and body are required!', 'error');
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title, body, author })
        });

        const data = await response.json();

        if (response.ok) {
            showNotification('✅ Blog created successfully!', 'success');
            document.getElementById('createForm').reset();
            loadBlogs();
        } else {
            showNotification(`❌ ${data.message}`, 'error');
        }
    } catch (error) {
        showNotification('❌ Failed to create blog', 'error');
        console.error('Error:', error);
    }
}

// READ All Blogs
async function loadBlogs() {
    const container = document.getElementById('blogsContainer');
    container.innerHTML = '<div class="loading">⏳ Loading blogs...</div>';

    try {
        const response = await fetch(API_URL);
        const blogs = await response.json();

        if (blogs.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <h3>📭 No blogs yet</h3>
                    <p>Create your first blog post above!</p>
                </div>
            `;
            return;
        }

        container.innerHTML = '';
        blogs.forEach(blog => {
            const blogCard = createBlogCard(blog);
            container.appendChild(blogCard);
        });
    } catch (error) {
        container.innerHTML = '<div class="loading">❌ Failed to load blogs</div>';
        console.error('Error:', error);
    }
}

// Create Blog Card Element
function createBlogCard(blog) {
    const card = document.createElement('div');
    card.className = 'blog-card';
    
    const createdDate = new Date(blog.createdAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });

    card.innerHTML = `
        <h3>${escapeHtml(blog.title)}</h3>
        <p>${escapeHtml(blog.body)}</p>
        <div class="blog-meta">
            <span class="blog-author">👤 ${escapeHtml(blog.author)}</span>
            <span>📅 ${createdDate}</span>
        </div>
        <div class="blog-actions">
            <button class="btn btn-edit" onclick="openUpdateModal('${blog._id}')">
                ✏️ Edit
            </button>
            <button class="btn btn-delete" onclick="deleteBlog('${blog._id}')">
                🗑️ Delete
            </button>
        </div>
    `;

    return card;
}

// Open Update Modal
async function openUpdateModal(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const data = await response.json();

        if (response.ok) {
            currentBlogId = id;
            document.getElementById('updateTitle').value = data.data.title;
            document.getElementById('updateBody').value = data.data.body;
            document.getElementById('updateAuthor').value = data.data.author;

            const modal = document.getElementById('updateModal');
            modal.classList.add('show');
        } else {
            showNotification('❌ Failed to load blog', 'error');
        }
    } catch (error) {
        showNotification('❌ Failed to load blog', 'error');
        console.error('Error:', error);
    }
}

// UPDATE Blog
async function updateBlog(e) {
    e.preventDefault();

    const title = document.getElementById('updateTitle').value.trim();
    const body = document.getElementById('updateBody').value.trim();
    const author = document.getElementById('updateAuthor').value.trim();

    if (!title || !body) {
        showNotification('Title and body are required!', 'error');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${currentBlogId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title, body, author })
        });

        const data = await response.json();

        if (response.ok) {
            showNotification('✅ Blog updated successfully!', 'success');
            closeModal();
            loadBlogs();
        } else {
            showNotification(`❌ ${data.message}`, 'error');
        }
    } catch (error) {
        showNotification('❌ Failed to update blog', 'error');
        console.error('Error:', error);
    }
}

// DELETE Blog
async function deleteBlog(id) {
    if (!confirm('Are you sure you want to delete this blog?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        const data = await response.json();

        if (response.ok) {
            showNotification('✅ Blog deleted successfully!', 'success');
            loadBlogs();
        } else {
            showNotification(`❌ ${data.message}`, 'error');
        }
    } catch (error) {
        showNotification('❌ Failed to delete blog', 'error');
        console.error('Error:', error);
    }
}

// Close Modal
function closeModal() {
    const modal = document.getElementById('updateModal');
    modal.classList.remove('show');
    currentBlogId = null;
    document.getElementById('updateForm').reset();
}

// Click outside modal to close
window.onclick = function(event) {
    const modal = document.getElementById('updateModal');
    if (event.target === modal) {
        closeModal();
    }
}

// Show Notification
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `notification ${type} show`;

    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
