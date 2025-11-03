class Cuti {
    constructor(nama, kuota) {
      this.nama = nama;
      this.kuota = kuota;
    }
  
    ajukanCuti(jumlah) {
      console.log(`${this.nama} mengajukan cuti selama ${jumlah} hari`);
    }
  
    tolak() {
      console.log(`${this.nama} tidak bisa mengajukan cuti karena melebihi kuota (${this.kuota} hari).`);
    }
  }
  
  class CutiTahunan extends Cuti {
    constructor(nama) {
      super(nama, 12); 
    }
  
    ajukanCuti(jumlah) {
      if (jumlah > this.kuota) {
        this.tolak();
      } else {
        console.log(`${this.nama} mengajukan Cuti Tahunan ${jumlah} hari (maks 12 hari).`);
      }
    }
  }
  
  class CutiSakit extends Cuti {
    constructor(nama) {
      super(nama, 2); 
    }
  
    ajukanCuti(jumlah) {
      if (jumlah > this.kuota) {
        this.tolak();
      } else {
        console.log(`${this.nama} mengajukan Cuti Sakit ${jumlah} hari (maks 2 hari).`);
      }
    }
  }
  
  class CutiMelahirkan extends Cuti {
    constructor(nama) {
      super(nama, 90); 
    }
  
    ajukanCuti(jumlah) {
      if (jumlah > this.kuota) {
        this.tolak();
      } else {
        console.log(`${this.nama} mengajukan Cuti Melahirkan ${jumlah} hari (maks 90 hari).`);
      }
    }
  }
  
  const pegawai1 = new CutiTahunan("Azzura");
  pegawai1.ajukanCuti(10);
  
  const pegawai2 = new CutiSakit("Aroyan");
  pegawai2.ajukanCuti(3);
  
  const pegawai3 = new CutiMelahirkan("Rara");
  pegawai3.ajukanCuti(100);