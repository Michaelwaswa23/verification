
import { supabase } from './supabase.js'

const statusEl = document.getElementById('verification-status')
const spinnerEl = document.getElementById('floating-spinner')
const loginBtn = document.getElementById('loginBtn')

// Spinner helpers
function showSpinner() { spinnerEl.style.display = 'flex' }
function hideSpinner() { spinnerEl.style.display = 'none' }

// Toast helper
function showToast(message, type = 'info') {
  const toastRoot = document.getElementById('toast-root')
  const toast = document.createElement('div')
  toast.className =
    'toast show mb-2 px-4 py-3 rounded shadow text-white ' +
    (type === 'error' ? 'bg-red-600' : 'bg-brand-500')
  toast.textContent = message
  toastRoot.appendChild(toast)
  setTimeout(() => toast.remove(), 4000)
}

// Handle verification
async function handleVerification() {
  showSpinner()
  statusEl.textContent = 'Verifying your email...'

  try {
    // Exchange the code in the URL for a session
    const { data, error } = await supabase.auth.exchangeCodeForSession(window.location.href)

    if (error) {
      statusEl.textContent = 'Verification failed.'
      showToast(error.message, 'error')
      hideSpinner()
      return
    }

    if (data?.session) {
      statusEl.textContent = 'Email verified successfully!'
      showToast('Your email has been verified.', 'info')
      hideSpinner()

      // Show login button
      loginBtn.classList.remove('hidden')

      // Auto-redirect after 2 seconds
      setTimeout(() => {
        window.location.href = 'login.html'
      }, 2000)
    } else {
      statusEl.textContent = 'No active session found. Please log in.'
      hideSpinner()
      loginBtn.classList.remove('hidden')
    }
  } catch (err) {
    statusEl.textContent = 'Unexpected error occurred.'
    showToast(err.message, 'error')
    hideSpinner()
  }
}

// Run on page load
handleVerification()
