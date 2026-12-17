## Optimizing canvas

1. Kasutasin staatiliste kujundite ja animatsioonide jaoks eraldi lõuendeid, sest nii ei pea staatilisi kujundeid iga animatsioonikaadriga uuesti joonistama.
2. Kasutasin animatsioonide käivitamiseks `requestAnimationFrame()` meetodit, sest see sünkroonib animatsiooni brauseri värskendussagedusega ja muudab liikumise sujuvamaks.
3. Peatasin animatsioonid `onUnmounted()` ja `cancelAnimationFrame()` abil, sest ebavajalike animatsioonide peatamine säästab arvuti ressursse.

## AI kasutamine

Kasutasin ChatGPT-d (GPT-6.2) Canvas API õppimiseks, koodinäidete koostamiseks ja vigade parandamiseks.