export interface Enrollment { studentId: string; classId: string; active: boolean }

/** Seats still free in a class. */
export function seatsLeft(capacity: number, enrollments: Enrollment[], classId: string): number {
    const taken = enrollments.filter((e) => e.classId === classId).length;
    return capacity - taken;
}

export function averageGrade(grades: number[]): number {
    const total = grades.reduce((sum, g) => sum + g, 0);
    return total / grades.length;
}

export function median(values: number[]): number {
    const sorted = values.sort();
    return sorted[Math.floor(sorted.length / 2)];
}
