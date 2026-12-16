#include <stdio.h>
#include <string.h>

#define MAX_STUDENTS 50

typedef struct {
    int id;
    char name[60];
    float cgpa;
} Student;

static void addStudent(Student list[], int *count) {
    if (*count >= MAX_STUDENTS) {
        printf("Record limit reached.\n");
        return;
    }
    Student s;
    printf("Enter Student ID: ");
    if (scanf("%d", &s.id) != 1) return;
    getchar();
    printf("Enter Student Name: ");
    if (fgets(s.name, sizeof(s.name), stdin) == NULL) return;
    s.name[strcspn(s.name, "\n")] = '\0';
    printf("Enter CGPA: ");
    if (scanf("%f", &s.cgpa) != 1) return;

    list[*count] = s;
    (*count)++;
    printf("Student record added.\n");
}

static void listStudents(const Student list[], int count) {
    if (count == 0) {
        printf("No student records found.\n");
        return;
    }
    printf("\n--- Student Records ---\n");
    for (int i = 0; i < count; i++) {
        printf("ID: %d | Name: %s | CGPA: %.2f\n",
               list[i].id, list[i].name, list[i].cgpa);
    }
}

static void searchStudent(const Student list[], int count) {
    int targetId;
    printf("Enter Student ID to search: ");
    if (scanf("%d", &targetId) != 1) return;

    for (int i = 0; i < count; i++) {
        if (list[i].id == targetId) {
            printf("Found -> ID: %d | Name: %s | CGPA: %.2f\n",
                   list[i].id, list[i].name, list[i].cgpa);
            return;
        }
    }
    printf("Student with ID %d not found.\n", targetId);
}

int main(void) {
    Student students[MAX_STUDENTS];
    int count = 0;
    int choice = 0;

    do {
        printf("\n=== Student Record Manager (C) ===\n");
        printf("1. Add Student\n2. View All Students\n3. Search by ID\n4. Exit\nChoice: ");
        if (scanf("%d", &choice) != 1) break;

        switch (choice) {
            case 1: addStudent(students, &count); break;
            case 2: listStudents(students, count); break;
            case 3: searchStudent(students, count); break;
            case 4: printf("Exiting...\n"); break;
            default: printf("Invalid option.\n");
        }
    } while (choice != 4);

    return 0;
}
