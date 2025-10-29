        // Data limbah berdasarkan kategori
        const dataLimbah = {
            sisa_makanan: [
                { value: 'nasi', text: '🍚 Nasi', yield: 0.50, fraksi: 0.86 },
                { value: 'lauk_pauk', text: '🍖 Lauk pauk (daging/berminyak)', yield: 0.40, fraksi: 0.84 },
                { value: 'sayur', text: '🥬 Sayur', yield: 0.45, fraksi: 0.85 },
                { value: 'buah_busuk', text: '🍞 Buah busuk / roti basi', yield: 0.48, fraksi: 0.85 },
                { value: 'nasi_lauk', text: '🍽️ Nasi dan lauk', yield: 0.40, fraksi: 0.80 },
                { value: 'nasi_sayur', text: '🥗 Nasi dan sayur', yield: 0.43, fraksi: 0.83 },
                { value: 'ampas', text: '☕ Ampas teh, ampas kopi, kulit buah', yield: 0.35, fraksi: 0.80 },
                { value: 'kulit_telur', text: '🥚 Kulit telur dan sisa bumbu dapur', yield: 0.25, fraksi: 0.75 }
            ],
            pertanian: [
                { value: 'daun_rumput', text: '🌿 Daun dan rumput basah', yield: 0.30, fraksi: 0.80 },
                { value: 'batang_jerami', text: '🌾 Batang dan jerami', yield: 0.28, fraksi: 0.75 },
                { value: 'batang_kering', text: '🪵 Batang kering dan ranting tanaman', yield: 0.25, fraksi: 0.70 }
            ],
            peternakan: [
                { value: 'kotoran_hewan', text: '🐄 Kotoran hewan (sapi/kambing)', yield: 0.27, fraksi: 0.80 },
                { value: 'sisa_pakan', text: '🥛 Sisa pakan basah dan air cucian kandang', yield: 0.22, fraksi: 0.78 }
            ]
        };

        // Event listener untuk kategori limbah
        document.getElementById('kategoriLimbah').addEventListener('change', function() {
            const kategori = this.value;
            const jenisLimbahSelect = document.getElementById('jenisLimbah');
            
            // Reset jenis limbah
            jenisLimbahSelect.innerHTML = '<option value="">Pilih jenis limbah</option>';
            
            if (kategori && dataLimbah[kategori]) {
                jenisLimbahSelect.disabled = false;
                
                // Tambahkan opsi berdasarkan kategori
                dataLimbah[kategori].forEach(item => {
                    const option = document.createElement('option');
                    option.value = item.value;
                    option.text = item.text;
                    option.dataset.yield = item.yield;
                    option.dataset.fraksi = item.fraksi;
                    jenisLimbahSelect.appendChild(option);
                });
            } else {
                jenisLimbahSelect.disabled = true;
            }
            
            // Reset hasil perhitungan
            document.getElementById('hasilPerhitungan').classList.add('hidden');
        });

        function hitungBiogas() {
            const kategoriLimbahSelect = document.getElementById('kategoriLimbah');
            const jenisLimbahSelect = document.getElementById('jenisLimbah');
            const massaLimbah = parseFloat(document.getElementById('massaLimbah').value);
            
            if (!kategoriLimbahSelect.value || !jenisLimbahSelect.value || !massaLimbah || massaLimbah <= 0) {
                alert('Mohon pilih kategori, jenis limbah, dan masukkan massa yang valid!');
                return;
            }
            
            const selectedOption = jenisLimbahSelect.options[jenisLimbahSelect.selectedIndex];
            const yield_ = parseFloat(selectedOption.dataset.yield);
            const fraksi = parseFloat(selectedOption.dataset.fraksi);
            const jenisLimbah = selectedOption.text;
            const kategoriLimbah = kategoriLimbahSelect.options[kategoriLimbahSelect.selectedIndex].text;
            
            // Perhitungan
            const volumeBiogas = massaLimbah * yield_ * fraksi;
            const energiBiogas = volumeBiogas * 20;
            const setaraLPG = Math.floor(energiBiogas / 46);
            const faktorEmisi = setaraLPG * 3;
            
            // Tampilkan hasil
            const tabelHasil = document.getElementById('tabelHasil');
            tabelHasil.innerHTML = `
                <tr class="hover:bg-emerald-50 transition-colors duration-200">
                    <td class="border border-emerald-200 p-4 font-medium text-emerald-800">${jenisLimbah}</td>
                    <td class="border border-emerald-200 p-4 text-gray-700">${massaLimbah.toFixed(1)}</td>
                    <td class="border border-emerald-200 p-4 text-blue-700 font-semibold">${volumeBiogas.toFixed(3)}</td>
                    <td class="border border-emerald-200 p-4 text-yellow-700 font-semibold">${energiBiogas.toFixed(2)}</td>
                    <td class="border border-emerald-200 p-4 text-green-700 font-bold">${setaraLPG}</td>
                    <td class="border border-emerald-200 p-4 text-red-700 font-semibold">${faktorEmisi}</td>
                </tr>
            `;
            
            // Tampilkan proses perhitungan
            const langkahPerhitungan = document.getElementById('langkahPerhitungan');
            langkahPerhitungan.innerHTML = `
                <div class="bg-white p-4 rounded-lg border-l-4 border-blue-500">
                    <h5 class="font-semibold text-blue-700 mb-2">Langkah 1: Menghitung Volume Biogas</h5>
                    <p class="text-gray-700 mb-2">
                        <strong>Rumus:</strong> Volume Biogas = Massa × Yield × Fraksi Organik
                    </p>
                    <p class="text-gray-600 font-mono bg-gray-100 p-2 rounded">
                        Volume Biogas = ${massaLimbah} kg × ${yield_} m³/kg × ${fraksi}
                    </p>
                    <p class="text-gray-600 font-mono bg-gray-100 p-2 rounded mt-1">
                        Volume Biogas = ${volumeBiogas.toFixed(3)} m³
                    </p>
                </div>

                <div class="bg-white p-4 rounded-lg border-l-4 border-yellow-500">
                    <h5 class="font-semibold text-yellow-700 mb-2">Langkah 2: Menghitung Energi Biogas</h5>
                    <p class="text-gray-700 mb-2">
                        <strong>Rumus:</strong> Energi = Volume Biogas × 20 MJ/m³
                    </p>
                    <p class="text-gray-600 font-mono bg-gray-100 p-2 rounded">
                        Energi Biogas = ${volumeBiogas.toFixed(3)} m³ × 20 MJ/m³
                    </p>
                    <p class="text-gray-600 font-mono bg-gray-100 p-2 rounded mt-1">
                        Energi Biogas = ${energiBiogas.toFixed(2)} MJ
                    </p>
                </div>

                <div class="bg-white p-4 rounded-lg border-l-4 border-green-500">
                    <h5 class="font-semibold text-green-700 mb-2">Langkah 3: Menghitung Kesetaraan LPG</h5>
                    <p class="text-gray-700 mb-2">
                        <strong>Rumus:</strong> Setara LPG = floor(Energi Biogas ÷ 46 MJ/kg)
                    </p>
                    <p class="text-gray-600 font-mono bg-gray-100 p-2 rounded">
                        Setara LPG = floor(${energiBiogas.toFixed(2)} MJ ÷ 46 MJ/kg)
                    </p>
                    <p class="text-gray-600 font-mono bg-gray-100 p-2 rounded mt-1">
                        Setara LPG = floor(${(energiBiogas/46).toFixed(2)}) = ${setaraLPG} kg
                    </p>
                </div>

                <div class="bg-white p-4 rounded-lg border-l-4 border-red-500">
                    <h5 class="font-semibold text-red-700 mb-2">Langkah 4: Menghitung Faktor Emisi CO₂</h5>
                    <p class="text-gray-700 mb-2">
                        <strong>Rumus:</strong> Faktor Emisi = Setara LPG × 3 kg CO₂/kg LPG
                    </p>
                    <p class="text-gray-600 font-mono bg-gray-100 p-2 rounded">
                        Faktor Emisi CO₂ = ${setaraLPG} kg × 3 kg CO₂/kg LPG
                    </p>
                    <p class="text-gray-600 font-mono bg-gray-100 p-2 rounded mt-1">
                        Faktor Emisi CO₂ = ${faktorEmisi} kg CO₂
                    </p>
                </div>

                <div class="bg-gradient-to-r from-green-100 to-blue-100 p-4 rounded-lg border-2 border-green-300">
                    <h5 class="font-semibold text-green-800 mb-2">📊 Ringkasan Hasil</h5>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                            <p><strong>Kategori:</strong> ${kategoriLimbah}</p>
                            <p><strong>Jenis Limbah:</strong> ${jenisLimbah}</p>
                            <p><strong>Massa Input:</strong> ${massaLimbah} kg</p>
                        </div>
                        <div>
                            <p><strong>Yield:</strong> ${yield_} m³/kg</p>
                            <p><strong>Fraksi Organik:</strong> ${fraksi}</p>
                            <p><strong>Volume Biogas:</strong> ${volumeBiogas.toFixed(3)} m³</p>
                        </div>
                    </div>
                </div>
            `;
            
            document.getElementById('hasilPerhitungan').classList.remove('hidden');
        }
        
        // Reset form ketika ada perubahan
        document.getElementById('jenisLimbah').addEventListener('change', function() {
            document.getElementById('hasilPerhitungan').classList.add('hidden');
        });
        
        document.getElementById('massaLimbah').addEventListener('input', function() {
            document.getElementById('hasilPerhitungan').classList.add('hidden');
        });