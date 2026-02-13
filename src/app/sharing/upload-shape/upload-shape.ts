import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-upload-shape',
  standalone: false,
  templateUrl: './upload-shape.html',
  styleUrl: './upload-shape.scss',
})
export class UploadShape {
  @Output() close = new EventEmitter<void>();

  fileName: string = '';
  description: string = '';
  selectedFile: File | null = null;

  onFileSelected(event: any): void {
    const file: File = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      this.fileName = file.name;
    }
  }

  onSubmit(): void {
    if (this.selectedFile) {
      console.log('Uploading file:', this.selectedFile.name);
      console.log('Description:', this.description);
      // Simulate upload delay
      setTimeout(() => {
        alert('File uploaded successfully!');
        this.closeModal();
      }, 1000);
    }
  }

  closeModal(): void {
    this.close.emit();
  }
}
