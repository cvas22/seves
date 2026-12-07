document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".btn--close-js").forEach(element =>
        element.addEventListener("click", event => {
            event.preventDefault()
            const alert = event.target.parentNode
            alert.parentNode.removeChild(alert)
        }),
    )
})

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".btn--close-notice-js").forEach(element =>
        element.addEventListener("click", event => {
            event.preventDefault()
            const notice = event.target.parentNode.parentNode.parentNode
            notice.parentNode.removeChild(notice)
        }),
    )
})

document.addEventListener("DOMContentLoaded", () => {
    const blockingErrorModal = document.getElementById("fr-modal-blocking-error")
    if (blockingErrorModal) {
        setTimeout(() => {
            dsfr(blockingErrorModal).modal.disclose()
            blockingErrorModal.addEventListener("dsfr.conceal", () => {
                window.location = window.location.href
            })
        }, 1000)
    }
})

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".dismissible-notice-js").forEach(notice => {
        const storageKey = notice.dataset.storageKey
        try {
            if (localStorage.getItem(storageKey)) return notice.remove()
        } catch {}
        notice.classList.remove("fr-hidden")
        notice.querySelector(".fr-btn--close")?.addEventListener("click", () => {
            try {
                localStorage.setItem(storageKey, new Date().toISOString())
            } catch {}
            notice.remove()
        })
    })
})

document.addEventListener("DOMContentLoaded", () => {
    const accountMenu = document.querySelector(".account-menu")
    const collapse = document.getElementById("account-menu")
    if (!accountMenu || !collapse) return
    let openedOnHover = false
    accountMenu.addEventListener("pointerenter", event => {
        if (event.pointerType !== "mouse") return
        openedOnHover = true
        dsfr(collapse).collapse.disclose()
    })
    accountMenu.addEventListener("pointerleave", event => {
        if (event.pointerType !== "mouse") return
        openedOnHover = false
        dsfr(collapse).collapse.conceal()
    })
    accountMenu.addEventListener(
        "click",
        event => {
            if (openedOnHover && event.target.closest(".fr-nav__btn")) event.stopPropagation()
        },
        {capture: true},
    )
})

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll('.message-unread a[target="_blank"]').forEach(link =>
        link.addEventListener("click", event => {
            event.currentTarget.closest(".message-unread").classList.remove("message-unread")
        }),
    )
})
