/** Kontak resmi Kelurahan Tingkir Lor, dari materi publikasi di situs lama. */
export const contact = {
  address: 'Jl. Kyai Zumri No. 1, Salatiga 50746',
  phone: { label: '0298-314388', href: 'tel:+62298314388' },
  email: 'tingkirlor@salatiga.go.id',
  instagram: {
    label: '@tingkir_lor_salatiga',
    href: 'https://www.instagram.com/tingkir_lor_salatiga/',
  },
  officialSite: 'https://tingkirlor.salatiga.go.id/',
  mapHref:
    'https://www.google.com/maps/search/?api=1&query=Kelurahan+Tingkir+Lor+Salatiga',
  directionsHref:
    'https://www.google.com/maps/dir/?api=1&destination=Kelurahan+Tingkir+Lor+Salatiga',
};

export const createMapEmbedHref = (language: string) =>
  `https://maps.google.com/maps?q=Kelurahan+Tingkir+Lor+Salatiga&z=14&hl=${language}&output=embed`;
