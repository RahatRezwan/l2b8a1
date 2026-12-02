const multiplyValue = (val: number, mul: number = 2): number => val * mul;

const processInput = (val: string | number | boolean): string | number => {
  if (typeof val === "string") {
    return val.trim().toLowerCase();
  } else if (typeof val === "number") {
    return val * 10;
  } else {
    return val ? "Active" : "Inactive";
  }
}

const formatCoordinate = (coordinate: readonly [number, number, string]): string => {
  const [lat, long, location] = coordinate;
  return `Location: ${location} (${lat}, ${long})`;
}

const concatenateArrays = <T> (...arrays: T[][]): T[] => {
  const result: T[] = [];

  for (const array of arrays) {
    for (const item of array) {
      result.push(item);
    }
  }

  return result;
}

interface Course {
  title: string;
  students: number;
  isPublished: boolean;
}

const getPopularCourses = (courses: Course[], minStudents: number): Course[] => {
  return courses.filter(course => course.isPublished && course.students >= minStudents);
}

const pluckValues = <T, K extends keyof T>(items: T[], key: K): T[K][] => {
  return items.map(item => item[key]);
}

class Employee {
  protected name: string;
  private baseSalary: number;

  constructor(name: string, baseSalary: number) {
    this.name = name;
    this.baseSalary = baseSalary;
  }

  getDetails(): string {
    return `Employee: ${this.name}, Base Salary: ${this.baseSalary}`;
  }
}

class Manager extends Employee {
  private department: string;

  constructor(name: string, baseSalary: number, department: string) {
    super(name, baseSalary);
    this.department = department;
  }

  getRoleInfo(): string {
    return `Manager of ${this.department}: ${this.name}`;
  }
}

const validateAgeAsync = (age: number): Promise<string> => {
  return new Promise<string>((resolve, reject) => {
    if (age < 18) {
      reject(new Error("Access Denied: Must be 18 or older"));
      return;
    }

    setTimeout(() => {
      resolve("Access Granted");
    }, 1000);
  });
};