"use strict";

const domutils = require("domutils-v4");
const {
  hasChildren,
  isCDATA,
  isComment,
  isDocument,
  isTag,
  isText,
} = require("domhandler");

module.exports = {
  ...domutils,
  hasChildren,
  isCDATA,
  isComment,
  isDocument,
  isTag,
  isText,
};
