import { Component, Input } from '@angular/core';

import { ImportValidationError } from './import-validation';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-admin-import-errors-view',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './import-errors-view.html',
    styleUrls: ['./admin-import-data.css'],
})
export class AdminImportErrorsViewComponent {
    @Input()
    validationErrors: ImportValidationError[] = [];
}


