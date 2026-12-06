# Pembantu Rumi -> Jawi (tempatan)

1. Pasang Python 3.10+ dari python.org.
2. Dalam folder ini:
   pip install -r requirements.txt
   python -m playwright install chromium
3. Uji dahulu:
   python jawi_helper.py --test "Selamat pagi Malaysia"
   (Jika gagal: python jawi_helper.py --debug --show --test "Selamat pagi")
4. Jalankan pembantu (biarkan terbuka semasa guna admin):
   python jawi_helper.py --origin https://NAMA-ANDA.vercel.app
   Untuk uji di komputer sendiri (localhost:3000), tiada --origin diperlukan.
5. Di admin, tab Rumi diisi, tekan "Tukar Rumi -> Jawi".

Guna pelayar Chrome/Edge. Jika Chrome bertanya kebenaran akses rangkaian tempatan, pilih Benarkan.
Pembantu hanya menerima permintaan daripada alamat yang anda senaraikan dengan --origin.
