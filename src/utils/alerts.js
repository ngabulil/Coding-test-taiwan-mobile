import Swal from 'sweetalert2';

const modalClasses = {
  popup: 'shop-alert',
  title: 'shop-alert__title',
  htmlContainer: 'shop-alert__content',
  actions: 'shop-alert__actions',
  confirmButton: 'shop-alert__button shop-alert__button--primary',
  cancelButton: 'shop-alert__button shop-alert__button--secondary',
};

export function showAddedNotification(productName) {
  return Swal.fire({
    toast: true,
    position: 'bottom-end',
    icon: 'success',
    title: 'Ditambahkan ke keranjang',
    text: productName,
    showConfirmButton: false,
    timer: 2200,
    timerProgressBar: true,
    customClass: {
      popup: 'shop-toast',
      title: 'shop-toast__title',
    },
  });
}

export async function confirmRemoveItem(productName) {
  const result = await Swal.fire({
    icon: 'warning',
    title: 'Hapus produk ini?',
    text: `${productName} akan dikeluarkan dari keranjang Anda.`,
    showCancelButton: true,
    confirmButtonText: 'Ya, hapus',
    cancelButtonText: 'Batalkan',
    reverseButtons: true,
    focusCancel: true,
    customClass: modalClasses,
    buttonsStyling: false,
  });

  return result.isConfirmed;
}

export async function confirmCheckout({ quantity, formattedTotal }) {
  const result = await Swal.fire({
    icon: 'question',
    title: 'Lanjutkan checkout?',
    text: `${quantity} item dengan total ${formattedTotal} siap diproses.`,
    showCancelButton: true,
    confirmButtonText: 'Checkout sekarang',
    cancelButtonText: 'Periksa lagi',
    reverseButtons: true,
    customClass: modalClasses,
    buttonsStyling: false,
  });

  return result.isConfirmed;
}

export function showEmptyCartAlert() {
  return Swal.fire({
    icon: 'info',
    title: 'Keranjang masih kosong',
    text: 'Tambahkan setidaknya satu produk sebelum checkout.',
    confirmButtonText: 'Mulai belanja',
    customClass: modalClasses,
    buttonsStyling: false,
  });
}

export async function processCheckout() {
  await Swal.fire({
    title: 'Memproses pesanan',
    text: 'Mohon tunggu sebentar...',
    timer: 900,
    timerProgressBar: true,
    allowEscapeKey: false,
    allowOutsideClick: false,
    didOpen: () => Swal.showLoading(),
    customClass: modalClasses,
  });
}

export function showCheckoutSuccess() {
  return Swal.fire({
    icon: 'success',
    title: 'Checkout berhasil!',
    text: 'Terima kasih. Pesanan Anda sudah kami terima.',
    confirmButtonText: 'Selesai',
    customClass: modalClasses,
    buttonsStyling: false,
  });
}
