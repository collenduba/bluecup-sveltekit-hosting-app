<script lang="ts">
    // Super-Admin MFA Enrollment Logic
    // Step 2 content based on template
</script>

<div class="flex-grow flex items-center justify-center p-4 sm:p-8 animate-fade-in-out">
    <div class="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
    <!-- Left Panel: The Enrollment Flow -->
    <div class="lg:col-span-7 flex flex-col gap-8">
    <!-- Stepper -->
    <nav aria-label="Progress">
    <ol class="flex items-center" role="list">
    <!-- Step 1: Completed -->
    <li class="relative pr-8 sm:pr-20">
    <div aria-hidden="true" class="absolute inset-0 flex items-center">
    <div class="h-0.5 w-full bg-primary"></div>
    </div>
    <a class="relative flex h-8 w-8 items-center justify-center rounded-full bg-primary hover:bg-emerald-400" href="#">
    <span class="material-symbols-outlined text-background-dark text-lg font-bold">check</span>
    <span class="absolute -bottom-8 w-32 text-center text-xs font-semibold text-primary">Choose Method</span>
    </a>
    </li>
    <!-- Step 2: Current -->
    <li class="relative pr-8 sm:pr-20">
    <div aria-hidden="true" class="absolute inset-0 flex items-center">
    <div class="h-0.5 w-full bg-border-dark"></div>
    </div>
    <a class="relative flex h-8 w-8 items-center justify-center rounded-full bg-primary border-2 border-primary z-10" href="#">
    <span class="text-background-dark font-bold text-sm">2</span>
    <span class="absolute -bottom-8 w-32 text-center text-xs font-bold text-white">Setup App</span>
    </a>
    </li>
    <!-- Step 3: Upcoming -->
    <li class="relative">
    <a class="relative flex h-8 w-8 items-center justify-center rounded-full bg-surface-dark border-2 border-border-dark hover:border-slate-500" href="#">
    <span class="text-slate-500 font-medium text-sm">3</span>
    <span class="absolute -bottom-8 w-32 text-center text-xs font-medium text-slate-500">Recovery Codes</span>
    </a>
    </li>
    </ol>
    </nav>
    <div class="space-y-2">
    <h1 class="text-3xl md:text-4xl font-black text-white tracking-tight">Set up Authenticator</h1>
    <p class="text-slate-400 text-lg">Use an app like Google Authenticator or Authy to scan the QR code.</p>
    </div>
    <!-- QR & Manual Entry Card -->
    <div class="bg-surface-dark rounded-2xl border border-border-dark overflow-hidden shadow-xl">
    <div class="p-6 sm:p-8 flex flex-col sm:flex-row gap-8 items-start">
    <!-- QR Code -->
    <div class="flex-shrink-0 bg-white p-3 rounded-xl mx-auto sm:mx-0">
    <div class="size-40 bg-contain bg-center bg-no-repeat" data-alt="QR Code for MFA enrollment" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuBl2DmWJBVZjurxZo3wnyu3o1V9g__-Rphc0QcuQ4fmB7qX2aBA4BMxcI8scLxiKIyCnNyCebb-M2HAiXnBd7hGNUvllUvHI_zS6GdA7O1W83Qo4xIWY-dLoqzTXR7KFdCIGgurO6pwhwO9WeaIP9zVK5LpE_N6IFTAQm2Hkdq3kkMgCIdMMD_du4oMntvgxDWA3etOewS8jUetcaHT6B3oQerVtj4fdlb0XcxDkHnxYoCEmdYFLrPdQEkzULZ_-p89DPiXf6W86_iI');">
    </div>
    </div>
    <!-- Manual Entry Details -->
    <div class="flex flex-col gap-4 w-full">
    <div>
    <h3 class="text-white font-bold text-lg mb-1">Scan the QR Code</h3>
    <p class="text-slate-400 text-sm leading-relaxed">
                                        Open your authenticator app on your phone and point the camera at the code.
                                    </p>
    </div>
    <div class="w-full h-[1px] bg-border-dark"></div>
    <div>
    <div class="flex justify-between items-center mb-2">
    <h3 class="text-white font-semibold text-sm">Can't scan?</h3>
    <span class="text-xs text-primary font-medium cursor-pointer hover:underline">How to add manually</span>
    </div>
    <div class="relative group">
    <div class="flex items-center w-full bg-background-dark border border-border-dark rounded-lg px-4 py-3 font-mono text-slate-300 text-sm tracking-wider">
                                            JBSW Y3DP EHPK 3PXP
                                        </div>
    <button class="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-md hover:bg-surface-dark text-slate-400 hover:text-white transition-colors" title="Copy code">
    <span class="material-symbols-outlined text-[18px]">content_copy</span>
    </button>
    </div>
    </div>
    </div>
    </div>
    </div>
    <!-- Verification Input -->
    <div class="flex flex-col gap-4 mt-2">
    <label class="text-white font-bold text-lg" for="verification-code">Enter verification code</label>
    <div class="flex gap-3 sm:gap-4 max-w-md">
    <input autofocus class="w-12 h-14 sm:w-14 sm:h-16 text-center text-2xl font-bold bg-surface-dark border border-border-dark rounded-lg text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder-slate-700" maxlength="1" placeholder="-" type="text"/>
    <input class="w-12 h-14 sm:w-14 sm:h-16 text-center text-2xl font-bold bg-surface-dark border border-border-dark rounded-lg text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder-slate-700" maxlength="1" placeholder="-" type="text"/>
    <input class="w-12 h-14 sm:w-14 sm:h-16 text-center text-2xl font-bold bg-surface-dark border border-border-dark rounded-lg text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder-slate-700" maxlength="1" placeholder="-" type="text"/>
    <div class="flex items-center justify-center text-slate-500 font-bold text-xl">-</div>
    <input class="w-12 h-14 sm:w-14 sm:h-16 text-center text-2xl font-bold bg-surface-dark border border-border-dark rounded-lg text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder-slate-700" maxlength="1" placeholder="-" type="text"/>
    <input class="w-12 h-14 sm:w-14 sm:h-16 text-center text-2xl font-bold bg-surface-dark border border-border-dark rounded-lg text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder-slate-700" maxlength="1" placeholder="-" type="text"/>
    <input class="w-12 h-14 sm:w-14 sm:h-16 text-center text-2xl font-bold bg-surface-dark border border-border-dark rounded-lg text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder-slate-700" maxlength="1" placeholder="-" type="text"/>
    </div>
    <p class="text-sm text-slate-500">Enter the 6-digit code generated by your app.</p>
    </div>
    <!-- Actions -->
    <div class="flex flex-col-reverse sm:flex-row items-center gap-4 pt-4 border-t border-border-dark">
    <button class="w-full sm:w-auto px-6 py-3 rounded-lg border border-border-dark text-slate-300 font-semibold text-sm hover:bg-surface-dark hover:text-white transition-colors">
                            Back to methods
                        </button>
    <button class="w-full sm:w-auto px-8 py-3 rounded-lg bg-primary text-background-dark font-bold text-sm hover:bg-emerald-400 hover:shadow-[0_0_20px_rgba(19,236,146,0.3)] transition-all flex items-center justify-center gap-2">
    <span>Verify & Continue</span>
    <span class="material-symbols-outlined text-[18px]">arrow_forward</span>
    </button>
    </div>
    </div>
    <!-- Right Panel: Context Sidebar -->
    <div class="lg:col-span-5 flex flex-col gap-6">
    <!-- Info Card -->
    <div class="bg-[#15261f] border border-[#2a4539] rounded-2xl p-6 relative overflow-hidden">
    <!-- Decorative background element -->
    <div class="absolute -top-10 -right-10 size-32 bg-primary/5 rounded-full blur-2xl"></div>
    <div class="flex items-start gap-4 relative z-10">
    <div class="flex-shrink-0 mt-1">
    <div class="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
    <span class="material-symbols-outlined">shield_lock</span>
    </div>
    </div>
    <div>
    <h3 class="text-white font-bold text-lg mb-2">Mandatory Security Protocol</h3>
    <p class="text-slate-400 text-sm leading-relaxed mb-4">
                                    As a Super-Admin, you have root access to sensitive tenant data. Multi-factor authentication adds a critical layer of defense against unauthorized access.
                                </p>
    <ul class="space-y-3">
    <li class="flex items-start gap-2 text-sm text-slate-300">
    <span class="material-symbols-outlined text-primary text-[18px] mt-0.5">check_circle</span>
    <span>Protects against password theft</span>
    </li>
    <li class="flex items-start gap-2 text-sm text-slate-300">
    <span class="material-symbols-outlined text-primary text-[18px] mt-0.5">check_circle</span>
    <span>Required for SOC2 compliance</span>
    </li>
    <li class="flex items-start gap-2 text-sm text-slate-300">
    <span class="material-symbols-outlined text-primary text-[18px] mt-0.5">check_circle</span>
    <span>Verifies your identity every 30 days</span>
    </li>
    </ul>
    </div>
    </div>
    </div>
    <!-- Help Link Card -->
    <div class="bg-background-dark border border-border-dark rounded-xl p-5 flex items-center justify-between group cursor-pointer hover:border-primary/50 transition-colors">
    <div class="flex items-center gap-3">
    <div class="text-slate-400 group-hover:text-primary transition-colors">
    <span class="material-symbols-outlined">contact_support</span>
    </div>
    <div>
    <p class="text-white font-semibold text-sm group-hover:text-primary transition-colors">Having trouble?</p>
    <p class="text-slate-500 text-xs">Contact the security team</p>
    </div>
    </div>
    <span class="material-symbols-outlined text-slate-500 group-hover:text-primary text-sm">open_in_new</span>
    </div>
    </div>
    </div>
</div>
