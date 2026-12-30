export function generateEmployee(firstName = 'Auto') {
  const unique = String(Date.now()).slice(-8);
  return {
    firstName,
    lastName: `User${unique}`,
    employeeId: `E${unique}`,
  };
}

export function generateJobTitle(prefix = 'QA') {
  const unique = String(Date.now()).slice(-8);
  return `${prefix} Title ${unique}`;
}