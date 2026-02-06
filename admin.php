<?php
require_once 'check_auth.php';
require_once 'db.php';

// Fetch all events
$stmt = $pdo->query("SELECT * FROM events ORDER BY created_at DESC");
$events = $stmt->fetchAll();

// Fetch Contacts
$stmt = $pdo->query("SELECT * FROM contacts ORDER BY created_at DESC");
$contacts = $stmt->fetchAll();

// Fetch CVs
$stmt = $pdo->query("SELECT * FROM cv_submissions ORDER BY created_at DESC");
$cvs = $stmt->fetchAll();

// Calculate simple stats
$totalEvents = count($events);
$catCounts = array_count_values(array_column($events, 'category'));
?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Dashboard - Wish Group</title>
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        rel="stylesheet">
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        body {
            font-family: 'Plus Jakarta Sans', sans-serif;
        }

        tr.highlight td {
            background-color: #eff6ff !important;
        }

        /* Floating Toolbar */
        .action-toolbar {
            position: fixed;
            bottom: 24px;
            left: 50%;
            transform: translateX(-50%) translateY(100px);
            background: white;
            padding: 12px 24px;
            border-radius: 16px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
            display: flex;
            align-items: center;
            gap: 16px;
            z-index: 1000;
            transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
            opacity: 0;
            border: 1px solid #f3f4f6;
        }

        .action-toolbar.visible {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }

        /* Modal Overlay */
        .modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 2000;
            opacity: 0;
            visibility: hidden;
            transition: all 0.2s ease;
            backdrop-filter: blur(4px);
        }

        .modal.active {
            opacity: 1;
            visibility: visible;
        }

        .modal-content {
            background: white;
            border-radius: 20px;
            width: 100%;
            max-width: 500px;
            transform: scale(0.95);
            transition: all 0.2s ease;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
        }

        .modal.active .modal-content {
            transform: scale(1);
        }
    </style>
</head>

<body class="bg-gray-50/50 min-h-screen">

    <!-- Navbar -->
    <nav class="bg-[#1A2B4C] text-white sticky top-0 z-50 shadow-lg">
        <div class="container mx-auto px-6 py-4 flex justify-between items-center">
            <div class="flex items-center gap-4">
                <img src="images/logo.webp" alt="Logo" class="h-8 bg-white/10 rounded px-1">
                <span class="font-bold text-lg tracking-wide">Admin Portal</span>
            </div>

            <div class="flex items-center gap-6">
                <a href="index.html" target="_blank"
                    class="text-gray-300 hover:text-white transition-colors text-sm font-medium flex items-center gap-2">
                    <i class="fa-solid fa-arrow-up-right-from-square"></i> Visit Site
                </a>
                <div class="h-6 w-px bg-white/20"></div>
                <div class="flex items-center gap-3">
                    <div class="text-right hidden md:block">
                        <div class="text-sm font-bold leading-none">
                            <?php echo htmlspecialchars($_SESSION['admin_username']); ?>
                        </div>
                        <div class="text-xs text-green-400 font-medium">Online</div>
                    </div>
                    <a href="logout.php"
                        class="bg-red-500/20 hover:bg-red-500 text-red-100 hover:text-white p-2 rounded-lg transition-all"
                        title="Logout">
                        <i class="fa-solid fa-power-off"></i>
                    </a>
                </div>
            </div>
        </div>
    </nav>

    <div class="container mx-auto px-6 py-8">

        <!-- Stats Row -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-10">
            <!-- Total Events -->
            <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                <div
                    class="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 text-xl">
                    <i class="fa-regular fa-images"></i>
                </div>
                <div>
                    <div class="text-gray-500 text-sm font-medium">Total Events</div>
                    <div class="text-2xl font-bold text-gray-800"><?php echo $totalEvents; ?></div>
                </div>
            </div>

            <!-- Categories -->
            <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                <div class="w-12 h-12 rounded-full bg-pink-50 flex items-center justify-center text-pink-600 text-xl">
                    <i class="fa-solid fa-gift"></i>
                </div>
                <div>
                    <div class="text-gray-500 text-sm font-medium">Charity</div>
                    <div class="text-2xl font-bold text-gray-800"><?php echo $catCounts['charity'] ?? 0; ?></div>
                </div>
            </div>

            <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                <div class="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center text-amber-600 text-xl">
                    <i class="fa-solid fa-champagne-glasses"></i>
                </div>
                <div>
                    <div class="text-gray-500 text-sm font-medium">Celebration</div>
                    <div class="text-2xl font-bold text-gray-800"><?php echo $catCounts['celebration'] ?? 0; ?></div>
                </div>
            </div>

            <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                <div
                    class="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 text-xl">
                    <i class="fa-solid fa-users"></i>
                </div>
                <div>
                    <div class="text-gray-500 text-sm font-medium">Team Building</div>
                    <div class="text-2xl font-bold text-gray-800"><?php echo $catCounts['team'] ?? 0; ?></div>
                </div>
            </div>

            <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                <div class="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 text-xl">
                    <i class="fa-solid fa-chalkboard-user"></i>
                </div>
                <div>
                    <div class="text-gray-500 text-sm font-medium">Training</div>
                    <div class="text-2xl font-bold text-gray-800"><?php echo $catCounts['training'] ?? 0; ?></div>
                </div>
            </div>
        </div>


        <!-- Main Content -->
        <div class="flex flex-col md:flex-row justify-between items-end md:items-center mb-8 gap-4">
            <div>
                <h2 class="text-3xl font-bold text-gray-800">Gallery Manager</h2>
                <p class="text-gray-500 mt-1">Manage dynamic photos for 'Life at Wish Group' section.</p>
            </div>
            <a href="add_event.php"
                class="bg-[#1A2B4C] hover:bg-blue-900 text-white px-6 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all flex items-center gap-2 transform hover:-translate-y-1">
                <i class="fa-solid fa-plus-circle"></i> Add New Photo
            </a>
        </div>

        <?php if (isset($_GET['success'])): ?>
            <div class="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl mb-8 flex items-center gap-3"
                role="alert">
                <i class="fa-solid fa-circle-check"></i>
                <div><span class="font-bold">Success!</span> Action completed successfully.</div>
            </div>
        <?php endif; ?>

        <!-- Grid Layout for Gallery -->
        <?php if (count($events) > 0): ?>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                <?php foreach ($events as $event): ?>
                    <div
                        class="group bg-white rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 overflow-hidden transition-all duration-300 flex flex-col h-full">
                        <!-- Image Area -->
                        <div class="relative h-48 overflow-hidden bg-gray-100">
                            <img src="<?php echo htmlspecialchars($event['image_path']); ?>" alt="Event"
                                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">

                            <!-- Overlay Badge -->
                            <div class="absolute top-3 right-3 bg-white/90 backdrop-blur text-xs font-bold px-3 py-1 rounded-full shadow-sm uppercase tracking-wide
                                <?php
                                if ($event['category'] == 'charity')
                                    echo 'text-pink-600';
                                elseif ($event['category'] == 'celebration')
                                    echo 'text-amber-600';
                                else
                                    echo 'text-indigo-600';
                                ?>">
                                <?php echo htmlspecialchars($event['category']); ?>
                            </div>
                        </div>

                        <!-- Content Area -->
                        <div class="p-5 flex-grow flex flex-col justify-between">
                            <div>
                                <h3 class="font-bold text-gray-800 text-lg mb-2 line-clamp-1"
                                    title="<?php echo htmlspecialchars($event['description']); ?>">
                                    <?php echo htmlspecialchars($event['description']); ?>
                                </h3>
                                <p class="text-xs text-gray-400 font-mono">ID: #<?php echo $event['id']; ?> •
                                    <?php echo date('M d, Y', strtotime($event['created_at'])); ?>
                                </p>
                            </div>

                            <!-- Actions -->
                            <div class="mt-5 pt-4 border-t border-gray-100 flex justify-between items-center">
                                <span class="text-gray-300 text-xs">Action</span>
                                <a href="event_actions.php?delete=<?php echo $event['id']; ?>"
                                    onclick="return confirm('Are you sure you want to delete this photo irrevocably?');"
                                    class="text-red-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors flex items-center gap-1 text-sm font-medium">
                                    <i class="fa-regular fa-trash-can"></i> Delete
                                </a>
                            </div>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
        <?php else: ?>
            <div class="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                <div
                    class="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300 text-3xl">
                    <i class="fa-regular fa-images"></i>
                </div>
                <h3 class="text-xl font-bold text-gray-400 mb-2">No photos found</h3>
                <p class="text-gray-400 mb-6">Start by uploading some event photos.</p>
                <a href="add_event.php" class="text-indigo-600 font-bold hover:underline">Add First Photo</a>
            </div>
        <?php endif; ?>

    </div>

    <!-- Job Applications Section -->
    <div class="container mx-auto px-6 mb-12">
        <h2 class="text-2xl font-bold text-gray-800 mb-6 border-b pb-4">Job Applications (Join Us)</h2>
        <?php if (count($cvs) > 0): ?>
            <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="bg-gray-50 border-b border-gray-100 text-xs uppercase text-gray-500 font-semibold">
                                <th class="p-4 w-10"><input type="checkbox" id="checkAllCv"></th>
                                <th class="p-4">Date</th>
                                <th class="p-4">Status</th>
                                <th class="p-4">Name</th>
                                <th class="p-4">Position</th>
                                <th class="p-4">Contact</th>
                                <th class="p-4">CV</th>
                                <th class="p-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-100 text-sm">
                            <?php foreach ($cvs as $cv): ?>
                                <tr class="hover:bg-gray-50/50 transition-colors row-item" data-type="cv"
                                    data-id="<?php echo $cv['id']; ?>"
                                    data-json='<?php echo htmlspecialchars(json_encode($cv), ENT_QUOTES, 'UTF-8'); ?>'>
                                    <td class="p-4">
                                        <input type="checkbox"
                                            class="row-checkbox rounded border-gray-300 text-indigo-600 focus:ring-indigo-500">
                                    </td>
                                    <td class="p-4 text-gray-500 whitespace-nowrap">
                                        <?php echo date('M d, Y', strtotime($cv['created_at'])); ?>
                                    </td>
                                    <td class="p-4">
                                        <select
                                            class="status-select text-xs font-bold uppercase border-0 rounded px-2 py-1 cursor-pointer focus:ring-0 w-24"
                                            data-id="<?php echo $cv['id']; ?>" data-type="cv"
                                            data-original="<?php echo $cv['status'] ?? 'unread'; ?>">
                                            <option value="unread" class="text-red-600 bg-red-50" <?php echo ($cv['status'] ?? 'unread') === 'unread' ? 'selected' : ''; ?>>Unread</option>
                                            <option value="read" class="text-green-600 bg-green-50" <?php echo ($cv['status'] ?? 'unread') === 'read' ? 'selected' : ''; ?>>Read</option>
                                        </select>
                                    </td>
                                    <td class="p-4 font-medium text-gray-800"><?php echo htmlspecialchars($cv['name']); ?></td>
                                    <td class="p-4">
                                        <span class="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs font-bold uppercase">
                                            <?php echo htmlspecialchars($cv['position'] ?? 'N/A'); ?>
                                        </span>
                                    </td>
                                    <td class="p-4 text-gray-600">
                                        <div class="flex flex-col">
                                            <span><i class="fa-regular fa-envelope w-4"></i>
                                                <?php echo htmlspecialchars($cv['email']); ?></span>
                                            <span><i class="fa-solid fa-phone w-4"></i>
                                                <?php echo htmlspecialchars($cv['phone']); ?></span>
                                        </div>
                                    </td>
                                    <td class="p-4">
                                        <a href="uploads/<?php echo htmlspecialchars($cv['filename']); ?>" download
                                            class="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-blue-100 transition-colors">
                                            <i class="fa-solid fa-download"></i> Download CV
                                        </a>
                                    </td>
                                    <td class="p-4 text-right">
                                        <a href="admin_actions.php?delete_cv=<?php echo $cv['id']; ?>"
                                            onclick="return confirm('Delete this application permanently?');"
                                            class="text-red-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors">
                                            <i class="fa-regular fa-trash-can"></i>
                                        </a>
                                    </td>
                                </tr>
                            <?php endforeach; ?>
                        </tbody>
                    </table>
                </div>
            </div>
        <?php else: ?>
            <div class="text-center py-12 bg-white rounded-2xl border border-dashed border-gray-200">
                <div class="text-gray-300 text-xl mb-2"><i class="fa-solid fa-briefcase"></i></div>
                <p class="text-gray-400">No job applications yet.</p>
            </div>
        <?php endif; ?>
    </div>

    <!-- Contact Inquiries Section -->
    <div class="container mx-auto px-6 mb-12">
        <h2 class="text-2xl font-bold text-gray-800 mb-6 border-b pb-4">Contact Inquiries</h2>
        <?php if (count($contacts) > 0): ?>
            <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="bg-gray-50 border-b border-gray-100 text-xs uppercase text-gray-500 font-semibold">
                                <th class="p-4 w-10"><input type="checkbox" id="checkAllContact"></th>
                                <th class="p-4">Date</th>
                                <th class="p-4">Status</th>
                                <th class="p-4">Name</th>
                                <th class="p-4">Category</th>
                                <th class="p-4">Contact Detail</th>
                                <th class="p-4">Message</th>
                                <th class="p-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-100 text-sm">
                            <?php foreach ($contacts as $contact): ?>
                                <tr class="hover:bg-gray-50/50 transition-colors row-item" data-type="contact"
                                    data-id="<?php echo $contact['id']; ?>"
                                    data-json='<?php echo htmlspecialchars(json_encode($contact), ENT_QUOTES, 'UTF-8'); ?>'>
                                    <td class="p-4">
                                        <input type="checkbox"
                                            class="row-checkbox rounded border-gray-300 text-indigo-600 focus:ring-indigo-500">
                                    </td>
                                    <td class="p-4 text-gray-500 whitespace-nowrap">
                                        <?php echo date('M d, Y', strtotime($contact['created_at'])); ?>
                                    </td>
                                    <td class="p-4">
                                        <select
                                            class="status-select text-xs font-bold uppercase border-0 rounded px-2 py-1 cursor-pointer focus:ring-0 w-24"
                                            data-id="<?php echo $contact['id']; ?>" data-type="contact"
                                            data-original="<?php echo $contact['status'] ?? 'unread'; ?>">
                                            <option value="unread" class="text-red-600 bg-red-50" <?php echo ($contact['status'] ?? 'unread') === 'unread' ? 'selected' : ''; ?>>Unread</option>
                                            <option value="read" class="text-green-600 bg-green-50" <?php echo ($contact['status'] ?? 'unread') === 'read' ? 'selected' : ''; ?>>Read</option>
                                        </select>
                                    </td>
                                    <td class="p-4 font-medium text-gray-800"><?php echo htmlspecialchars($contact['name']); ?>
                                    </td>
                                    <td class="p-4">
                                        <span class="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs font-bold uppercase">
                                            <?php echo htmlspecialchars($contact['category']); ?>
                                        </span>
                                    </td>
                                    <td class="p-4 text-gray-600">
                                        <div class="flex flex-col">
                                            <span><?php echo htmlspecialchars($contact['email']); ?></span>
                                            <span
                                                class="text-xs text-gray-400"><?php echo htmlspecialchars($contact['phone']); ?></span>
                                        </div>
                                    </td>
                                    <td class="p-4 text-gray-600 max-w-md">
                                        <div class="line-clamp-2" title="<?php echo htmlspecialchars($contact['message']); ?>">
                                            <?php echo htmlspecialchars($contact['message']); ?>
                                        </div>
                                    </td>
                                    <td class="p-4 text-right">
                                        <a href="admin_actions.php?delete_contact=<?php echo $contact['id']; ?>"
                                            onclick="return confirm('Delete this inquiry permanently?');"
                                            class="text-red-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors">
                                            <i class="fa-regular fa-trash-can"></i>
                                        </a>
                                    </td>
                                </tr>
                            <?php endforeach; ?>
                        </tbody>
                    </table>
                </div>
            </div>
        <?php else: ?>
            <div class="text-center py-12 bg-white rounded-2xl border border-dashed border-gray-200">
                <div class="text-gray-300 text-xl mb-2"><i class="fa-regular fa-envelope"></i></div>
                <p class="text-gray-400">No contact inquiries yet.</p>
            </div>
        <?php endif; ?>
    </div>

    <!-- Dynamic Action Toolbar -->
    <div id="actionToolbar" class="action-toolbar">
        <div class="flex items-center gap-3 pr-4 border-r border-gray-100">
            <span
                class="bg-indigo-50 text-indigo-600 w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold"
                id="selectedCount">0</span>
            <span class="text-gray-500 text-sm font-medium">Selected</span>
        </div>

        <div class="flex items-center gap-2" id="singleActions">
            <button onclick="viewSelected()"
                class="p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                title="View Details">
                <i class="fa-regular fa-eye text-lg"></i>
            </button>
            <button onclick="editSelected()"
                class="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                title="Edit">
                <i class="fa-regular fa-pen-to-square text-lg"></i>
            </button>
        </div>

        <div class="flex items-center gap-2">
            <button onclick="deleteSelected()"
                class="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                <i class="fa-regular fa-trash-can text-lg"></i>
            </button>
        </div>
    </div>

    <!-- View Modal -->
    <div id="viewModal" class="modal">
        <div class="modal-content overflow-hidden">
            <div class="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                <h3 class="font-bold text-gray-800 text-lg">Application Details</h3>
                <button onclick="closeModals()" class="text-gray-400 hover:text-gray-600"><i
                        class="fa-solid fa-xmark"></i></button>
            </div>
            <div class="p-6 space-y-4" id="viewModalContent">
                <!-- Content injected via JS -->
            </div>
            <div class="bg-gray-50 px-6 py-4 border-t border-gray-100 text-right">
                <button onclick="closeModals()"
                    class="bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-lg text-sm font-bold hover:bg-gray-50">Close</button>
            </div>
        </div>
    </div>

    <!-- Edit Modal -->
    <div id="editModal" class="modal">
        <div class="modal-content overflow-hidden">
            <form id="editForm" onsubmit="handleEditSubmit(event)">
                <div class="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                    <h3 class="font-bold text-gray-800 text-lg">Edit Record</h3>
                    <button type="button" onclick="closeModals()" class="text-gray-400 hover:text-gray-600"><i
                            class="fa-solid fa-xmark"></i></button>
                </div>
                <div class="p-6 space-y-4" id="editModalContent">
                    <!-- Form fields injected via JS -->
                </div>
                <div class="bg-gray-50 px-6 py-4 border-t border-gray-100 text-right flex justify-end gap-3">
                    <button type="button" onclick="closeModals()"
                        class="text-gray-500 font-bold text-sm hover:text-gray-700">Cancel</button>
                    <button type="submit"
                        class="bg-[#1A2B4C] text-white px-6 py-2 rounded-lg text-sm font-bold hover:bg-blue-900 shadow-lg">Save
                        Changes</button>
                </div>
            </form>
        </div>
    </div>

    <footer class="text-center py-8 text-gray-400 text-sm">
        &copy; <?php echo date('Y'); ?> Wish Group Admin Panel
    </footer>

    <script>
        document.addEventListener('DOMContentLoaded', function () {
            let selectedItems = new Set();
            let lastSelectedType = null;

            // --- Toolbar Logic ---
            function updateToolbar() {
                const count = selectedItems.size;
                const toolbar = document.getElementById('actionToolbar');
                const singleActions = document.getElementById('singleActions');

                document.getElementById('selectedCount').textContent = count;

                if (count > 0) {
                    toolbar.classList.add('visible');
                } else {
                    toolbar.classList.remove('visible');
                }

                if (count === 1) {
                    singleActions.style.display = 'flex';
                } else {
                    singleActions.style.display = 'none';
                }
            }

            // Expose specific functions to global scope for button clicks
            // Expose specific functions to global scope for button clicks
            window.viewSelected = function () {
                if (selectedItems.size !== 1) return;
                const id = Array.from(selectedItems)[0];
                const row = document.querySelector(`tr[data-id="${id}"]`);
                if (!row) return;

                const data = JSON.parse(row.dataset.json);
                const type = row.dataset.type;
                const content = document.getElementById('viewModalContent');

                if (type === 'cv') {
                    content.innerHTML = `
                        <div class="space-y-6">
                            <!-- Header -->
                            <div class="flex justify-between items-start border-b border-gray-100 pb-4">
                                <div>
                                    <h4 class="text-xl font-bold text-gray-900 text-balance">${data.name}</h4>
                                    <p class="text-sm text-indigo-600 font-bold mt-1 uppercase tracking-wide">${data.position}</p>
                                </div>
                                <span class="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${data.status === 'unread' ? 'bg-red-50 text-red-600 border-red-100' : 'bg-green-50 text-green-600 border-green-100'}">
                                    ${data.status}
                                </span>
                            </div>

                            <!-- Contact Info -->
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-50/50 p-4 rounded-2xl border border-gray-100">
                                <div>
                                    <div class="flex items-center gap-2 text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">
                                        <i class="fa-regular fa-envelope"></i> Email
                                    </div>
                                    <p class="text-gray-800 font-medium break-all">${data.email}</p>
                                </div>
                                <div>
                                    <div class="flex items-center gap-2 text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">
                                        <i class="fa-solid fa-phone"></i> Phone
                                    </div>
                                    <p class="text-gray-800 font-medium font-mono">${data.phone}</p>
                                </div>
                            </div>

                            <!-- Message -->
                            <div>
                                <label class="text-xs text-gray-400 font-bold uppercase tracking-wider mb-2 block pl-1">Message</label>
                                <div class="bg-gray-50 rounded-2xl p-4 border border-gray-100 text-gray-700 text-sm leading-relaxed whitespace-pre-wrap max-h-60 overflow-y-auto custom-scrollbar">
                                    ${data.message || '<span class="text-gray-400 italic">No message provided</span>'}
                                </div>
                            </div>

                            <!-- Footer Action -->
                            <div class="pt-2">
                                <a href="uploads/${data.filename}" download class="w-full flex items-center justify-center gap-2 bg-[#1A2B4C] text-white py-3 rounded-xl font-bold hover:bg-blue-900 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                                    <i class="fa-solid fa-cloud-arrow-down"></i>
                                    <span>Download Resume / CV</span>
                                </a>
                            </div>
                        </div>
                    `;
                } else {
                    content.innerHTML = `
                         <div class="space-y-6">
                            <!-- Header -->
                            <div class="flex justify-between items-start border-b border-gray-100 pb-4">
                                <div>
                                    <h4 class="text-xl font-bold text-gray-900 text-balance">${data.name}</h4>
                                    <span class="inline-flex items-center gap-1.5 mt-2 px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wide">
                                        <i class="fa-solid fa-tag text-[10px]"></i> ${data.category}
                                    </span>
                                </div>
                                <span class="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${data.status === 'unread' ? 'bg-red-50 text-red-600 border-red-100' : 'bg-green-50 text-green-600 border-green-100'}">
                                    ${data.status}
                                </span>
                            </div>

                            <!-- Contact Info -->
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-50/50 p-4 rounded-2xl border border-gray-100">
                                <div>
                                    <div class="flex items-center gap-2 text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">
                                        <i class="fa-regular fa-envelope"></i> Email
                                    </div>
                                    <p class="text-gray-800 font-medium break-all">${data.email}</p>
                                </div>
                                <div>
                                    <div class="flex items-center gap-2 text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">
                                        <i class="fa-solid fa-phone"></i> Phone
                                    </div>
                                    <p class="text-gray-800 font-medium font-mono">${data.phone}</p>
                                </div>
                            </div>

                            <!-- Message -->
                            <div>
                                <label class="text-xs text-gray-400 font-bold uppercase tracking-wider mb-2 block pl-1">Message</label>
                                <div class="bg-gray-50 rounded-2xl p-4 border border-gray-100 text-gray-700 text-sm leading-relaxed whitespace-pre-wrap max-h-60 overflow-y-auto custom-scrollbar">
                                    ${data.message || '<span class="text-gray-400 italic">No message provided</span>'}
                                </div>
                            </div>
                        </div>
                    `;
                }

                document.getElementById('viewModal').classList.add('active');
            };

            window.editSelected = function () {
                if (selectedItems.size !== 1) return;
                const id = Array.from(selectedItems)[0];
                const row = document.querySelector(`tr[data-id="${id}"]`);
                if (!row) return;

                const data = JSON.parse(row.dataset.json);
                const type = row.dataset.type;
                const content = document.getElementById('editModalContent');

                let fields = '';
                if (type === 'cv') {
                    fields = `
                        <input type="hidden" name="action" value="update_cv_details">
                        <input type="hidden" name="id" value="${data.id}">
                        <div class="grid grid-cols-1 gap-4">
                            <div><label class="block text-xs font-bold text-gray-500 mb-1">Full Name</label><input type="text" name="name" value="${data.name}" class="w-full border-gray-200 rounded-lg text-sm focus:ring-indigo-500"></div>
                            <div><label class="block text-xs font-bold text-gray-500 mb-1">Position</label><input type="text" name="position" value="${data.position}" class="w-full border-gray-200 rounded-lg text-sm focus:ring-indigo-500"></div>
                            <div><label class="block text-xs font-bold text-gray-500 mb-1">Email</label><input type="email" name="email" value="${data.email}" class="w-full border-gray-200 rounded-lg text-sm focus:ring-indigo-500"></div>
                            <div><label class="block text-xs font-bold text-gray-500 mb-1">Phone</label><input type="text" name="phone" value="${data.phone}" class="w-full border-gray-200 rounded-lg text-sm focus:ring-indigo-500"></div>
                        </div>
                    `;
                } else {
                    fields = `
                        <input type="hidden" name="action" value="update_contact_details">
                        <input type="hidden" name="id" value="${data.id}">
                        <div class="grid grid-cols-1 gap-4">
                            <div><label class="block text-xs font-bold text-gray-500 mb-1">Full Name</label><input type="text" name="name" value="${data.name}" class="w-full border-gray-200 rounded-lg text-sm focus:ring-indigo-500"></div>
                            <div><label class="block text-xs font-bold text-gray-500 mb-1">Category</label>
                                <select name="category" class="w-full border-gray-200 rounded-lg text-sm focus:ring-indigo-500">
                                    <option value="charity" ${data.category.toLowerCase() == 'charity' ? 'selected' : ''}>Charity</option>
                                    <option value="celebration" ${data.category.toLowerCase() == 'celebration' ? 'selected' : ''}>Celebration</option>
                                    <option value="team" ${data.category.toLowerCase() == 'team' ? 'selected' : ''}>Team Building</option>
                                     <option value="training" ${data.category.toLowerCase() == 'training' ? 'selected' : ''}>Training</option>
                                </select>
                            </div>
                            <div><label class="block text-xs font-bold text-gray-500 mb-1">Email</label><input type="email" name="email" value="${data.email}" class="w-full border-gray-200 rounded-lg text-sm focus:ring-indigo-500"></div>
                            <div><label class="block text-xs font-bold text-gray-500 mb-1">Phone</label><input type="text" name="phone" value="${data.phone}" class="w-full border-gray-200 rounded-lg text-sm focus:ring-indigo-500"></div>
                        </div>
                    `;
                }

                content.innerHTML = fields;
                document.getElementById('editModal').classList.add('active');
            };

            window.deleteSelected = function () {
                if (selectedItems.size === 0) return;

                if (!confirm(`Are you sure you want to delete ${selectedItems.size} items? This cannot be undone.`)) return;

                // Determine type from one of the items
                const id = Array.from(selectedItems)[0];
                const row = document.querySelector(`tr[data-id="${id}"]`);
                if (!row) return;

                const type = row.dataset.type; // Assumes all selected are same type
                // In a robust system we should separate, but UI segregates tables mostly.
                // Admin might select from both tables? The current UI allows it. 
                // We should handle deletion individually or batch per type.

                let cvIds = [];
                let contactIds = [];

                selectedItems.forEach(id => {
                    const r = document.querySelector(`tr[data-id="${id}"]`);
                    if (r) {
                        if (r.dataset.type === 'cv') cvIds.push(id);
                        if (r.dataset.type === 'contact') contactIds.push(id);
                    }
                });

                // Simple sequential delete requests or batch if implemented. 
                // Since existing backend uses individual delete mostly, or we can use the batch logic from previous turn if we had it.
                // We'll just iterate and trigger deletes for now or use the bulk logic which IS implemented (bulk_delete_cvs).
                // Actually the PHP bulk logic requires form submission.
                // We will implement a JS fetch loop for simplicity here as 'delete' is complex to batch without form.

                // Better: Create a form dynamically and submit it? Or just hit the delete endpoint for each.
                // Hitting endpoint for each is easiest to implement quickly.

                let promises = [];
                cvIds.forEach(id => {
                    promises.push(fetch(`admin_actions.php?delete_cv=${id}`).then(() => { }));
                });
                contactIds.forEach(id => {
                    promises.push(fetch(`admin_actions.php?delete_contact=${id}`).then(() => { }));
                });

                Promise.all(promises).then(() => {
                    location.reload();
                });
            };

            window.closeModals = function () {
                document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
            };

            window.handleEditSubmit = function (e) {
                e.preventDefault();
                const form = e.target;
                const formData = new FormData(form);

                fetch('admin_actions.php', {
                    method: 'POST',
                    body: formData
                })
                    .then(response => response.json())
                    .then(data => {
                        if (data.success) {
                            alert('Updated successfully');
                            location.reload();
                        } else {
                            alert('Error: ' + data.message);
                        }
                    })
                    .catch(err => alert('Error submitting form'));
            };


            // --- Selection Logic ---
            function updateRowHighlight(checkbox) {
                const row = checkbox.closest('tr');
                const id = row.dataset.id;

                if (checkbox.checked) {
                    row.classList.add('highlight');
                    selectedItems.add(id);
                } else {
                    row.classList.remove('highlight');
                    selectedItems.delete(id);
                }
                updateToolbar();
            }

            const rowCheckboxes = document.querySelectorAll('.row-checkbox');
            rowCheckboxes.forEach(cb => {
                cb.addEventListener('change', function () {
                    updateRowHighlight(this);
                });
            });

            // Select All Handlers
            const checkAllCv = document.getElementById('checkAllCv');
            if (checkAllCv) {
                checkAllCv.addEventListener('change', function () {
                    const table = this.closest('table');
                    const checkboxes = table.querySelectorAll('tbody .row-checkbox');
                    checkboxes.forEach(cb => {
                        cb.checked = this.checked;
                        updateRowHighlight(cb);
                    });
                });
            }

            const checkAllContact = document.getElementById('checkAllContact');
            if (checkAllContact) {
                checkAllContact.addEventListener('change', function () {
                    const table = this.closest('table');
                    const checkboxes = table.querySelectorAll('tbody .row-checkbox');
                    checkboxes.forEach(cb => {
                        cb.checked = this.checked;
                        updateRowHighlight(cb);
                    });
                });
            }

            // Handle Status Changes (Existing Logic Preserved)
            function updateSelectColor(select) {
                if (select.value === 'read') {
                    select.classList.remove('text-red-600', 'bg-red-50');
                    select.classList.add('text-green-600', 'bg-green-50');
                } else {
                    select.classList.remove('text-green-600', 'bg-green-50');
                    select.classList.add('text-red-600', 'bg-red-50');
                }
            }
            const statusSelects = document.querySelectorAll('.status-select');
            statusSelects.forEach(select => {
                updateSelectColor(select);
                select.addEventListener('change', function () {
                    const id = this.dataset.id;
                    const type = this.dataset.type;
                    const status = this.value;
                    updateSelectColor(this);
                    fetch('admin_actions.php', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                        body: `action=update_status&type=${type}&id=${id}&status=${status}`
                    }); // Simplified error handling for brevity
                });
            });
        });
    </script>
</body>

</html>