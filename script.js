let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
let editId = null;

function bookBus() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let bus = document.getElementById("bus").value;

    if (!name || !email || !phone || !bus) {
        alert("Please fill all fields");
        return;
    }

    if (editId) {
        bookings = bookings.map(b =>
            b.id === editId ? { id: editId, name, email, phone, bus } : b
        );
        editId = null;
    } else {
        bookings.push({
            id: Date.now(),
            name,
            email,
            phone,
            bus
        });
    }

    localStorage.setItem("bookings", JSON.stringify(bookings));
    clearForm();
    renderBookings();
}

function renderBookings() {
    let list = document.getElementById("bookingList");
    let filter = document.getElementById("filterBus").value;

    list.innerHTML = "";

    bookings
        .filter(b => filter === "All" || b.bus === filter)
        .forEach(b => {
            list.innerHTML += `
                <tr>
                    <td>${b.name}</td>
                    <td>${b.email}</td>
                    <td>${b.phone}</td>
                    <td>${b.bus}</td>
                    <td>
                        <button class="edit" onclick="editBooking(${b.id})">Edit</button>
                        <button class="delete" onclick="deleteBooking(${b.id})">Delete</button>
                    </td>
                </tr>
            `;
        });
}

function editBooking(id) {
    let booking = bookings.find(b => b.id === id);

    document.getElementById("name").value = booking.name;
    document.getElementById("email").value = booking.email;
    document.getElementById("phone").value = booking.phone;
    document.getElementById("bus").value = booking.bus;

    editId = id;
}

function deleteBooking(id) {
    bookings = bookings.filter(b => b.id !== id);
    localStorage.setItem("bookings", JSON.stringify(bookings));
    renderBookings();
}

function clearForm() {
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("bus").value = "";
}

renderBookings();
