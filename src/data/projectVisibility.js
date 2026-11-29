const hiddenProjects = new Set(['keg-and-barrel'])

export function isProjectVisible(id) {
  return !hiddenProjects.has(id)
}
