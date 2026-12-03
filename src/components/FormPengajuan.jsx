import React from 'react';

export default function FormPengajuan({ 
  selectedSurat, 
  user, 
  formData, 
  handleInputChange, 
  handleFileChange, 
  handleSubmitForm, 
  submitStatus, 
  styles 
}) {
  return (
    <div style={styles.formContainer}>
      <div style={{ marginBottom: '25px' }}>
        <h1 style={styles.formMainTitle}>Pengurusan {selectedSurat}</h1>
        <p style={styles.formSubtitle}>
          Silahkan isi form dibawah untuk melakukan pengurusan {selectedSurat}
        </p>
      </div>

      {submitStatus && (
        <div style={styles.successAlert}>
          {submitStatus}
        </div>
      )}

      <form onSubmit={handleSubmitForm} style={styles.twoColumnGrid}>
        
        {/* KOLOM KIRI */}
        <div style={styles.column}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>NIM</label>
            <input 
              type="text" 
              value={user?.nim || '60200125025'} 
              readOnly 
              style={styles.inputReadOnly} 
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Nama Mahasiswa</label>
            <input 
              type="text" 
              value={user?.nama || 'Muhammad Zulfiqar'} 
              readOnly 
              style={styles.inputReadOnly} 
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Jenis Kelamin</label>
            <input 
              type="text" 
              name="jenisKelamin"
              value={formData.jenisKelamin} 
              onChange={handleInputChange}
              style={styles.inputReadOnly} 
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Tempat, Tanggal Lahir</label>
            <input 
              type="text" 
              name="ttl"
              value={formData.ttl} 
              onChange={handleInputChange}
              style={styles.inputReadOnly} 
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Fakultas / Jurusan</label>
            <input 
              type="text" 
              name="fakultasJurusan"
              value={formData.fakultasJurusan} 
              readOnly 
              style={styles.inputReadOnly} 
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Semester</label>
            <input 
              type="text" 
              name="semester"
              value={formData.semester} 
              onChange={handleInputChange}
              style={styles.inputReadOnly} 
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Email</label>
            <input 
              type="email" 
              value={user?.email || `${user?.nim || '60200125025'}@uin-alauddin.ac.id`} 
              readOnly 
              style={styles.inputReadOnly} 
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Alamat</label>
            <textarea 
              name="alamat"
              rows="3"
              value={formData.alamat}
              onChange={handleInputChange}
              required
              placeholder="Masukkan alamat lengkap saat ini..."
              style={styles.textareaEditable}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Nomor Telepon</label>
            <input 
              type="tel" 
              name="noTelepon"
              value={formData.noTelepon}
              onChange={handleInputChange}
              required
              placeholder="Masukkan Nomor Telepon Anda"
              style={styles.inputEditable}
            />
          </div>
        </div>

        {/* KOLOM KANAN */}
        <div style={styles.column}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>IPK</label>
            <input 
              type="text" 
              name="ipk"
              value={formData.ipk}
              onChange={handleInputChange}
              required
              placeholder="Contoh: 3.85"
              style={styles.inputEditable}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Keperluan</label>
            <textarea 
              name="keperluan"
              rows="4"
              value={formData.keperluan}
              onChange={handleInputChange}
              required
              placeholder="Contoh: Pengurusan Beasiswa Pemda Kab. Bulukumba"
              style={styles.textareaEditable}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Lampiran (Format: Pdf, max: 2MB)</label>
            <div style={styles.fileInputWrapper}>
              <input 
                type="file" 
                accept=".pdf"
                onChange={handleFileChange}
                required
                style={styles.fileInput}
              />
            </div>
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Tanggal Permohonan</label>
            <input 
              type="date" 
              name="tanggalPermohonan"
              value={formData.tanggalPermohonan}
              onChange={handleInputChange}
              required
              style={styles.inputEditable}
            />
          </div>

          <div style={{ marginTop: '24px' }}>
            <button type="submit" style={styles.submitBtn}>
              Kirim
            </button>
          </div>
        </div>

      </form>
    </div>
  );
}