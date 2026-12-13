export function getLocation() {
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
            reject(new Error('Browser tidak mendukung akses lokasi.'))
            return
        }

        navigator.geolocation.getCurrentPosition(
            position => {
                const { latitude, longitude, accuracy } = position.coords

                const currentLocation = {
                    latitude,
                    longitude
                }

                resolve(currentLocation)
            },
            error => {
                let message = 'Gagal mendapatkan lokasi Anda.'

                if (error.code === 1) {
                    message = 'Izin lokasi ditolak. Aktifkan izin lokasi untuk melanjutkan absensi.'
                } else if (error.code === 2) {
                    message = 'Lokasi tidak tersedia. Periksa GPS atau koneksi perangkat Anda.'
                } else if (error.code === 3) {
                    message = 'Pengambilan lokasi melewati batas waktu. Silakan coba lagi.'
                }

                reject(new Error(message))
            },
            {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 0
            }
        )
    })
}
