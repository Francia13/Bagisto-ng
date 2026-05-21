// import { CommonModule } from '@angular/common';
// import { Component } from '@angular/core';
// import JSZip from 'jszip';

// @Component({
//   selector: 'app-admin-import-images',
//   standalone: true,
//   imports: [CommonModule],
//   templateUrl: './admin-import-images.html',
//   styleUrl: './admin-import-images.css',
// })
// export class AdminImportImages {
//   images: string[] = [];
  
//   message = '';

//   async onZipSelected(event: any){
//     const files = event.target.files[0];
//     const zip = new JSZip();

//     const contenu = await zip.loadAsync(files);
//     const imgList: string[] = [];
//     for(const filename of Object.keys(contenu.files)){
//       const filedata = contenu.files[filename];
//       if(filedata.dir) {
//         const blob = await filedata.async('blob');
//         const url = URL.createObjectURL(blob);
//         imgList.push(url);
//       }
//     }

//     this.images = imgList;
//     this.message = 'Images chargées';

//     localStorage.setItem('import_images', JSON.stringify(this.images));
//   }
// }
import { Component } from '@angular/core';
import { ImportImage } from '../../services/import-image';

@Component({
  selector: 'app-admin-import-image',
  standalone: true,
  imports: [],
  templateUrl: './admin-import-images.html',
  styleUrl: './admin-import-images.css',
})

export class AdminImportImage {

  zipFile!: File;

  message = '';

  constructor(
    private importImage: ImportImage
  ) {}

  onFile(event: any) {

    this.zipFile =
      event.target.files[0];

  }

  importer() {

    if (!this.zipFile) {

      this.message =
        'Choisir ZIP';

      return;

    }

    this.importImage
      .importZip(this.zipFile)
      .subscribe({

        next: (res: any) => {

          console.log(res);

          this.message =
            'Images importées';

        },

        error: (err) => {

          console.log(err);

          this.message =
            'Erreur import';

        }

      });

  }

}