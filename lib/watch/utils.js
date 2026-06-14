'use strict'

const chalk = require('chalk')
const path = require('node:path')

const REGEX_META = /[|()[\]{}*+?^$\\]/

function escapeRegExp (value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

const arrayToRegExp = (arr) => {
  const reg = arr.map((file) => {
    if (REGEX_META.test(file)) {
      return file
    }

    if (file === '.swp') {
      return `${escapeRegExp(file)}$`
    }

    return `(^|[/\\\\])${escapeRegExp(file)}($|[/\\\\])`
  }).join('|')
  return new RegExp(`(${reg})`)
}

const logWatchVerbose = (event, filepath) => {
  const relativeFilepath = path.relative(process.cwd(), filepath)
  console.log(
    chalk.gray(
      `[fastify-cli] watch - '${event}' occurred on '${relativeFilepath}'`
    )
  )
}

module.exports = {
  arrayToRegExp,
  logWatchVerbose
}
