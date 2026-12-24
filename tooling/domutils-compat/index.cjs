// Cheerio Select 2 and CSS Select 5 still read node predicates from DomUtils.
// DomUtils 4 moved those exports to domhandler. Keep traversal on DomUtils 4.
const dom = require('domutils-engine');
const { isTag, isCDATA, isText, isComment, isDirective, isDocument, hasChildren } = require('domhandler');

module.exports = { ...dom, isTag, isCDATA, isText, isComment, isDirective, isDocument, hasChildren };
