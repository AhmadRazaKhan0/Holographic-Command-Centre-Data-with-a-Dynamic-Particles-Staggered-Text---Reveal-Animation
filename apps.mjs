document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('studentForm');
    const body = document.getElementById('studentBody');
    const emptyView = document.getElementById('emptyView');
    const countTotal = document.getElementById('count-total');
    const lastReg = document.getElementById('last-reg');
    const searchBar = document.getElementById('searchBar');
    const card = document.getElementById('card');

    let students = [];

    // 3D Tilt Effect on Card (Desktop Only)

    if (!window.matchMedia("(pointer: coarse)").matches) {
        card.addEventListener('mousemove', (e) => {
            const { left, top, width, height } = card.getBoundingClientRect();
            const x = (e.clientX - left) / width - 0.5;
            const y = (e.clientY - top) / height - 0.5;
            card.style.transform = `perspective(1000px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateY(0) rotateX(0)`;
        });
    }

    function updateUI() {
        const query = searchBar.value.toLowerCase().trim();
        const filtered = students.filter(s =>
            s.name.toLowerCase().includes(query)
        );

        body.innerHTML = '';
        filtered.forEach((student, idx) => {
            const tr = document.createElement('tr');
            tr.className = 'student-row';
            tr.style.animationDelay = `${idx * 0.05}s`;
            tr.innerHTML = `
                        <td>${student.uuid}</td>
                        <td style="color: #fff; font-weight: bold;">${student.name}</td>
                        <td>${student.father}</td>
                        <td>#${student.roll}</td>
                        <td><span style="color: var(--accent)">${student.sec}</span></td>
                        <td><button class="btn-del" onclick="removeStudent('${student.id}')">×</button></td>
                    `;
            body.appendChild(tr);
        });

        emptyView.style.display = filtered.length > 0 ? 'none' : 'block';
        countTotal.innerText = students.length;
        lastReg.innerText = students.length > 0 ? students[students.length - 1].sec : '---';
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const newStudent = {
            id: Date.now().toString(),
            uuid: Math.random().toString(16).slice(2, 6).toUpperCase(),
            name: document.getElementById('nameInput').value,
            father: document.getElementById('fatherInput').value,
            roll: document.getElementById('rollInput').value,
            sec: document.getElementById('secInput').value
        };

        students.push(newStudent);
        form.reset();
        updateUI();

        // Feedback pulse
        card.style.borderColor = 'var(--accent)';
        setTimeout(() => card.style.borderColor = 'var(--card-border)', 400);
    });

    window.removeStudent = (id) => {
        students = students.filter(s => s.id !== id);
        updateUI();
    };

    document.getElementById('purgeBtn').addEventListener('click', () => {
        if (students.length === 0) return;
        if (confirm("CRITICAL: Finalize memory purge?")) {
            students = [];
            updateUI();
        }
    });

    searchBar.addEventListener('input', updateUI);
});