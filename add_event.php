<?php
require_once 'check_auth.php';
?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Add Event - Wish Group Admin</title>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        rel="stylesheet">
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        body {
            font-family: 'Plus Jakarta Sans', sans-serif;
        }
    </style>
</head>

<body class="bg-gray-100 min-h-screen flex items-center justify-center p-4">

    <div class="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
        <div class="mb-6 text-center">
            <h2 class="text-2xl font-bold text-gray-800">Add New Event</h2>
            <p class="text-gray-500 text-sm">Upload a new photo to the gallery</p>
        </div>

        <form action="event_actions.php" method="POST" enctype="multipart/form-data" class="space-y-5">

            <input type="hidden" name="action" value="add">

            <div>
                <label class="block text-gray-700 font-semibold mb-2 text-sm">Category *</label>
                <div class="relative">
                    <select name="category"
                        class="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-gray-50 text-gray-800 appearance-none"
                        required>
                        <option value="charity">Charity</option>
                        <option value="celebration">Celebration</option>
                        <option value="team">Team Building</option>
                        <option value="training">Training</option>
                    </select>
                    <div class="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-gray-500">
                        <svg class="w-4 h-4 fill-current" viewBox="0 0 20 20">
                            <path
                                d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                        </svg>
                    </div>
                </div>
            </div>

            <div>
                <label class="block text-gray-700 font-semibold mb-2 text-sm">Event Image *</label>
                <input type="file" name="image" accept="image/*"
                    class="w-full border border-gray-200 rounded-xl p-2 text-sm bg-gray-50 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-indigo-100 file:text-indigo-700 hover:file:bg-indigo-200 transition"
                    required>
            </div>

            <div>
                <label class="block text-gray-700 font-semibold mb-2 text-sm">Description *</label>
                <textarea name="description" rows="3"
                    class="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-gray-50 text-gray-800 placeholder-gray-400"
                    placeholder="Enter short description..." required></textarea>
            </div>

            <div class="flex gap-3 pt-2">
                <a href="admin.php"
                    class="w-1/2 bg-gray-100 text-gray-600 py-3 rounded-xl hover:bg-gray-200 transition font-bold text-center border border-gray-200">
                    Cancel
                </a>
                <button type="submit"
                    class="w-1/2 bg-[#1A2B4C] text-white py-3 rounded-xl hover:bg-[#2a4575] transition font-bold shadow-lg shadow-indigo-200">
                    Upload
                </button>
            </div>

        </form>
    </div>

</body>

</html>