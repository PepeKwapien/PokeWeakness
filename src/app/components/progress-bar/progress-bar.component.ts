import { Component, computed, input } from '@angular/core';

@Component({
    selector: 'app-progress-bar',
    templateUrl: './progress-bar.component.html',
    styleUrl: './progress-bar.component.scss'
})
export class ProgressBarComponent {
    public readonly value = input(0);
    public readonly max = input(120);

    public readonly fillPercentage = computed(() => Math.min((this.value() / this.max()) * 100, 100));

    public readonly statClass = computed(() => {
        if (this.fillPercentage() < 35) {
            return 'weak';
        } else if (this.fillPercentage() < 70) {
            return 'average';
        } else if (this.fillPercentage() < 90) {
            return 'strong';
        } else {
            return 'epic';
        }
    });
}
