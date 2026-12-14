
const copyButton = document.getElementById("copyDiscord");
const copyMessage = document.getElementById("copyMessage");

copyButton.addEventListener("click", async function () {

    try {
        await navigator.clipboard.writeText(".7jz");

        copyButton.textContent = "تم النسخ ✓";
        copyMessage.textContent = "تم نسخ اسم Discord بنجاح";

    } catch (error) {

        copyMessage.textContent = "انسخ اسم المستخدم يدوياً: .7jz";

    }

});

