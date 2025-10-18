$(document).ready(function () {
  // === DATABASE SEMENTARA (Array Objek) ===
  let books = [
    { id: 1, title: "Laskar Pelangi", author: "Andrea Hirata", year: 2005 },
    {
      id: 2,
      title: "Bumi Manusia",
      author: "Pramoedya Ananta Toer",
      year: 1980,
    },
  ];

  // === FUNGSI READ (Menampilkan Semua Buku) ===
  function displayBooks() {
    const bookList = $("#book-list");
    bookList.empty(); // Kosongkan tabel sebelum diisi ulang

    // Loop setiap buku di array 'books'
    $.each(books, function (index, book) {
      const bookRow = `
                <tr data-id="${book.id}">
                    <td>${book.title}</td>
                    <td>${book.author}</td>
                    <td>${book.year}</td>
                    <td>
                        <button class="btn btn-edit">Edit</button>
                        <button class="btn btn-danger btn-delete">Hapus</button>
                    </td>
                </tr>
            `;
      bookList.append(bookRow); // Tambahkan baris baru ke tabel
    });
  }

  // === FUNGSI Utility (Membersihkan Form) ===
  function clearForm() {
    $("#book-id").val("");
    $("#book-title").val("");
    $("#book-author").val("");
    $("#book-year").val("");

    // Kembalikan tampilan tombol ke default (Tambah)
    $("#btn-add").removeClass("hide");
    $("#btn-update").addClass("hide");
    $("#btn-cancel").addClass("hide");
  }

  // === FUNGSI CREATE (Tambah Buku Baru) ===
  $("#btn-add").on("click", function () {
    // 1. Ambil data dari form
    const title = $("#book-title").val();
    const author = $("#book-author").val();
    const year = $("#book-year").val();

    // 2. Validasi sederhana
    if (!title || !author || !year) {
      alert("Semua field wajib diisi!");
      return;
    }

    // 3. Buat objek buku baru
    const newBook = {
      id: Date.now(), // Gunakan timestamp sebagai ID unik
      title: title,
      author: author,
      year: parseInt(year),
    };

    // 4. Tambahkan ke array 'books'
    books.push(newBook);

    // 5. Tampilkan ulang data & bersihkan form
    displayBooks();
    clearForm();
  });

  // === FUNGSI DELETE (Hapus Buku) ===
  // Gunakan event delegation karena tombol .btn-delete dibuat dinamis
  $("#book-list").on("click", ".btn-delete", function () {
    if (confirm("Apakah Anda yakin ingin menghapus buku ini?")) {
      // 1. Ambil ID buku dari baris tabel
      const bookId = $(this).closest("tr").data("id");

      // 2. Hapus buku dari array menggunakan filter
      books = books.filter((book) => book.id !== bookId);

      // 3. Tampilkan ulang data
      displayBooks();
    }
  });

  // === FUNGSI UPDATE (Tahap 1: Isi Form dengan Data) ===
  // Event delegation untuk tombol .btn-edit
  $("#book-list").on("click", ".btn-edit", function () {
    // 1. Ambil ID buku
    const bookId = $(this).closest("tr").data("id");

    // 2. Cari buku di array
    const bookToEdit = books.find((book) => book.id === bookId);

    // 3. Isi form dengan data buku tersebut
    $("#book-id").val(bookToEdit.id);
    $("#book-title").val(bookToEdit.title);
    $("#book-author").val(bookToEdit.author);
    $("#book-year").val(bookToEdit.year);

    // 4. Ubah tampilan tombol (Sembunyikan Add, Tampilkan Update)
    $("#btn-add").addClass("hide");
    $("#btn-update").removeClass("hide");
    $("#btn-cancel").removeClass("hide");
  });

  // === FUNGSI UPDATE (Tahap 2: Simpan Perubahan) ===
  $("#btn-update").on("click", function () {
    // 1. Ambil ID dari form (input hidden)
    const bookId = Number($("#book-id").val());

    // 2. Ambil data baru dari form
    const newTitle = $("#book-title").val();
    const newAuthor = $("#book-author").val();
    const newYear = $("#book-year").val();

    // 3. Validasi
    if (!newTitle || !newAuthor || !newYear) {
      alert("Semua field wajib diisi!");
      return;
    }

    // 4. Cari index buku yang akan diupdate
    const bookIndex = books.findIndex((book) => book.id === bookId);

    // 5. Update data di array
    if (bookIndex !== -1) {
      books[bookIndex].title = newTitle;
      books[bookIndex].author = newAuthor;
      books[bookIndex].year = parseInt(newYear);
    }

    // 6. Tampilkan ulang data & bersihkan form
    displayBooks();
    clearForm();
  });

  // === Tombol Batal (Saat mode update) ===
  $("#btn-cancel").on("click", function () {
    clearForm();
  });

  // === PANGGIL FUNGSI AWAL ===
  // Tampilkan data buku saat halaman pertama kali dimuat
  displayBooks();
});
