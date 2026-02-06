<?php
session_start();
require_once 'db.php';

$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = trim($_POST['username']);
    $password = trim($_POST['password']);

    if (!empty($username) && !empty($password)) {
        try {
            $stmt = $pdo->prepare("SELECT id, password FROM admins WHERE username = ?");
            $stmt->execute([$username]);
            $admin = $stmt->fetch();

            if ($admin && password_verify($password, $admin['password'])) {
                // Success
                $_SESSION['admin_id'] = $admin['id'];
                $_SESSION['admin_username'] = $username;
                header("Location: admin.php");
                exit();
            } else {
                $error = "Invalid username or password.";
            }
        } catch (PDOException $e) {
            $error = "Database error: " . $e->getMessage();
        }
    } else {
        $error = "Please fill in all fields.";
    }
}
?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Login - Wish Group</title>
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        body {
            font-family: 'Plus Jakarta Sans', sans-serif;
            margin: 0;
            padding: 0;
            overflow: hidden;
            background-color: #f8fafc;
        }

        /* Abstract Fluid Gradient - Matching specific requested style */
        .fluid-gradient {
            background:
                radial-gradient(circle at 10% 20%, rgba(29, 78, 216, 0.45) 0%, transparent 40%),
                radial-gradient(circle at 90% 10%, rgba(234, 179, 8, 0.4) 0%, transparent 45%),
                radial-gradient(circle at 50% 50%, rgba(0, 0, 0, 0) 0%, transparent 100%),
                radial-gradient(circle at 80% 80%, rgba(29, 78, 216, 0.35) 0%, transparent 40%),
                radial-gradient(circle at 20% 90%, rgba(234, 179, 8, 0.3) 0%, transparent 45%),
                linear-gradient(135deg, #1e3a8a 0%, #172554 100%);
            width: 100%;
            height: 100%;
            position: relative;
            overflow: hidden;
        }

        /* Abstract Curves Overlay to simulate the fluid 3D shape */
        .fluid-curve {
            position: absolute;
            width: 140%;
            height: 140%;
            border-radius: 40%;
            filter: blur(80px);
            opacity: 0.6;
            animation: float-curve 15s infinite ease-in-out;
        }

        .curve-1 {
            background: linear-gradient(45deg, #fbbf24, #d97706);
            top: -20%;
            left: 50%;
            transform: translate(-50%, 0) rotate(10deg);
            animation-delay: 0s;
        }

        .curve-2 {
            background: linear-gradient(to right, #60a5fa, #3b82f6);
            bottom: -30%;
            right: -20%;
            width: 120%;
            height: 120%;
            animation-delay: -5s;
            filter: blur(90px);
            opacity: 0.5;
        }

        .curve-3 {
            background: #fef3c7;
            top: 30%;
            left: -30%;
            width: 80%;
            height: 80%;
            filter: blur(100px);
            opacity: 0.3;
            animation-delay: -2s;
        }

        @keyframes float-curve {

            0%,
            100% {
                transform: translate(0, 0) rotate(0deg) scale(1);
            }

            33% {
                transform: translate(30px, -50px) rotate(10deg) scale(1.1);
            }

            66% {
                transform: translate(-20px, 20px) rotate(-5deg) scale(0.95);
            }
        }

        /* Input Styling */
        .custom-input {
            transition: all 0.2s ease;
        }

        .custom-input:focus {
            border-color: #2563eb;
            box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.1);
        }

        .custom-btn {
            background-color: #1e3a8a;
            color: white;
            transition: all 0.3s ease;
        }

        .custom-btn:hover {
            background-color: #172554;
            transform: translateY(-1px);
            box-shadow: 0 10px 15px -3px rgba(30, 58, 138, 0.3);
        }

        .custom-btn:active {
            transform: translateY(0);
        }
    </style>
</head>

<body class="w-full h-screen flex items-center justify-center p-4 md:p-8">

    <!-- Main Card Container -->
    <div
        class="bg-white rounded-[2rem] shadow-2xl overflow-hidden w-full max-w-[1200px] h-[700px] flex flex-col md:flex-row relative z-10">

        <!-- Left Side: Form -->
        <div class="w-full md:w-[45%] lg:w-[40%] p-8 md:p-12 lg:p-16 flex flex-col justify-center bg-white relative">

            <!-- Mobile Brand (Visible only on small screens) -->
            <div class="md:hidden mb-8">
                <img src="images/logo.webp" alt="Wish Group" class="h-10">
            </div>

            <!-- Desktop Brand -->
            <div class="hidden md:block absolute top-12 left-12">
                <img src="images/logo.webp" alt="Wish Group" class="h-12">
            </div>

            <div class="max-w-sm w-full mx-auto">
                <div class="mb-10">
                    <h1 class="text-3xl font-bold text-slate-900 mb-3 ml-[-2px]">Welcome Back</h1>
                    <p class="text-slate-500 text-sm">Please enter your details.</p>
                </div>

                <?php if ($error): ?>
                    <div
                        class="mb-6 bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm flex items-center gap-2 border border-red-100">
                        <i class="fa-solid fa-circle-exclamation"></i>
                        <?php echo htmlspecialchars($error); ?>
                    </div>
                <?php endif; ?>

                <form method="POST" class="flex flex-col gap-5">
                    <!-- Username -->
                    <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <i class="fa-regular fa-user text-slate-400"></i>
                        </div>
                        <input type="text" name="username" placeholder="Username *" required
                            class="custom-input w-full pl-11 pr-4 py-3.5 rounded-xl border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none bg-white">
                    </div>

                    <!-- Password -->
                    <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <i class="fa-solid fa-lock text-slate-400 text-sm"></i>
                        </div>
                        <input type="password" name="password" placeholder="Password *" required
                            class="custom-input w-full pl-11 pr-4 py-3.5 rounded-xl border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none bg-white">
                    </div>

                    <div class="flex items-center justify-between text-xs text-slate-500 px-1">
                        <label class="flex items-center gap-2 cursor-pointer hover:text-slate-700 transition-colors">
                            <div class="w-4 h-4 rounded border border-slate-300 flex items-center justify-center">
                                <i class="fa-solid fa-check text-[10px] text-white opacity-0 hover:opacity-100"></i>
                            </div>
                            Remember me
                        </label>
                        <a href="#" class="hover:text-blue-600 transition-colors">Forgot password?</a>
                    </div>

                    <button type="submit"
                        class="custom-btn w-full py-3.5 rounded-full font-bold text-sm tracking-wide mt-2 shadow-lg shadow-blue-900/10">
                        LOGIN
                    </button>
                </form>

                <div class="mt-8 text-center">
                    <a href="index.html"
                        class="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-slate-600 transition-colors">
                        <i class="fa-solid fa-arrow-left"></i> Back to Website
                    </a>
                </div>
            </div>

            <div class="absolute bottom-6 left-0 w-full text-center">
                <p class="text-[10px] text-slate-300 uppercase tracking-widest font-bold">&copy;2025 Wish Group</p>
            </div>
        </div>

        <!-- Right Side: Abstract Visual -->
        <div class="hidden md:block flex-1 relative overflow-hidden bg-slate-900">
            <div class="fluid-gradient">
                <div class="fluid-curve curve-1"></div>
                <div class="fluid-curve curve-2"></div>
                <div class="fluid-curve curve-3"></div>
            </div>

            <!-- Text Overlay on Right Side -->
            <div
                class="absolute inset-0 flex flex-col justify-center items-center text-white z-20 pointer-events-none p-12 text-center">
                <h2 class="text-4xl font-bold mb-4 drop-shadow-lg">We are Wish Group.</h2>
                <p class="text-white/80 max-w-md text-sm leading-relaxed drop-shadow-md">
                    Your Professional One-Stop High-End Financial Solution.
                </p>
            </div>
        </div>

    </div>

</body>

</html>