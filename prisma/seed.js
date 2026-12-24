const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Memulai seeding database Week 3...');

  await prisma.supplyOrder.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();


  const hashedPassword = await bcrypt.hash('password123', 10);

  const user1 = await prisma.user.create({
    data: {
      name: 'Jonathan Admin',
      email: 'jonathan@bangunsupply.id',
      password: hashedPassword,
    },
  });

  const user2 = await prisma.user.create({
    data: {
      name: 'Budi Logistik',
      email: 'budi@bangunsupply.id',
      password: hashedPassword,
    },
  });

  
  const categoriesData = [
    { name: 'Semen & Perekat', description: 'Semen portland, mortar instan, dan perekat bata ringan' },
    { name: 'Besi & Baja', description: 'Besi beton polos/ulir, wiremesh, dan baja ringan' },
    { name: 'Pasir, Split & Bata', description: 'Pasir cor, batu split, bata merah, dan hebel' },
    { name: 'Kayu & Triplek', description: 'Kaso, balok kayu, dan multiplek bekisting' },
    { name: 'Cat & Finishing', description: 'Cat tembok, waterproofing, dan pelapis akhir' },
  ];

  const categories = [];
  for (const cat of categoriesData) {
    const created = await prisma.category.create({ data: cat });
    categories.push(created);
  }

  // 3. Seed Sample Supply Orders (milik user1 & user2)
  await prisma.supplyOrder.createMany({
    data: [
      {
        contractorName: 'CV Karya Mandiri - Proyek Ruko Dago',
        picEmail: 'logistik@karyamandiri.co.id',
        materialName: 'Semen Tiga Roda 50kg',
        quantity: 120,
        fleetType: 'Truk Double (CDD)',
        totalPrice: 7800000,
        status: 'Dalam Pengiriman',
        notes: 'Turunkan di area gudang depan sebelum pukul 10.00 WIB.',
        categoryId: categories[0].id,
        userId: user1.id,
      },
      {
        contractorName: 'PT Graha Konstruksi - Klaster Buahbatu',
        picEmail: 'pengadaan@grahakonstruksi.id',
        materialName: 'Besi Beton Ulir 13mm (12m)',
        quantity: 85,
        fleetType: 'Truk Engkel (CDE)',
        totalPrice: 11475000,
        status: 'Siap Muat',
        notes: 'Pastikan terpal terpasang rapat.',
        categoryId: categories[1].id,
        userId: user1.id,
      },
      {
        contractorName: 'Mandor Agus - Renovasi Gudang Cimahi',
        picEmail: 'agus.proyek@example.com',
        materialName: 'Pasir Cor Hitam (m3)',
        quantity: 6,
        fleetType: 'Dump Truck',
        totalPrice: 2400000,
        status: 'Terkirim',
        notes: 'Sudah diterima mandor di lokasi proyek.',
        categoryId: categories[2].id,
        userId: user2.id,
      },
    ],
  });

  console.log('Seeding Week 3 selesai! (2 users, 5 categories, 3 orders)');
}

main()
  .catch((e) => {
    console.error('Error saat seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });