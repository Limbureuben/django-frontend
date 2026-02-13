import { Component, OnInit } from '@angular/core';
import { MOCK_FILES, ShapeFile } from './mock-data';

@Component({
  selector: 'app-landingpage',
  standalone: false,
  templateUrl: './landingpage.html',
  styleUrl: './landingpage.scss',
})
export class Landingpage implements OnInit {
  files: ShapeFile[] = MOCK_FILES;
  filteredFiles: ShapeFile[] = [];
  activeTab: string = 'All Files';
  tabs: string[] = ['All Files', 'DBF (Attributes)', 'TIF (Raster)', 'Vector Shapes'];
  isSidebarOpen: boolean = false;
  isUploadModalOpen: boolean = false;

  ngOnInit(): void {
    this.filterFiles(this.activeTab);
  }

  toggleSidebar(): void {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  openUploadModal(): void {
    this.isSidebarOpen = false; // Close sidebar when opening modal
    this.isUploadModalOpen = true;
  }

  closeUploadModal(): void {
    this.isUploadModalOpen = false;
  }

  filterFiles(tab: string): void {
    this.activeTab = tab;
    if (tab === 'All Files') {
      this.filteredFiles = this.files;
    } else if (tab === 'Vector Shapes') {
      this.filteredFiles = this.files.filter(f => ['SHP', 'ZIP'].includes(f.type));
    } else if (tab === 'DBF (Attributes)') {
      this.filteredFiles = this.files.filter(f => f.type === 'DBF');
    } else if (tab === 'TIF (Raster)') {
      this.filteredFiles = this.files.filter(f => f.type === 'TIF');
    }
  }

  getTypeBadgeClass(type: string): string {
    switch (type) {
      case 'DBF': return 'badge-dbf';
      case 'TIF': return 'badge-tif';
      case 'SHP': return 'badge-shp';
      case 'ZIP': return 'badge-zip';
      default: return 'badge-default';
    }
  }
}
