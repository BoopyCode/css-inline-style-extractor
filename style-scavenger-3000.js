#!/usr/bin/env node

// Style-Scavenger 3000: Because inline styles are the glitter of web development
// They get everywhere and are impossible to clean up

const fs = require('fs');
const path = require('path');

// Configuration - adjust these if you're feeling adventurous
const DEFAULT_EXTENSIONS = ['.html', '.js', '.jsx', '.tsx', '.vue'];
const STYLE_REGEX = /style\s*=\s*["'][^"']*["']/gi;

function findInlineStyles(dir) {
    const results = [];
    
    // Walk through files like a detective at a crime scene
    function walk(currentPath) {
        const items = fs.readdirSync(currentPath);
        
        for (const item of items) {
            const fullPath = path.join(currentPath, item);
            const stat = fs.statSync(fullPath);
            
            if (stat.isDirectory()) {
                walk(fullPath);
            } else if (DEFAULT_EXTENSIONS.includes(path.extname(item))) {
                // Found a suspect file!
                const content = fs.readFileSync(fullPath, 'utf8');
                const matches = content.match(STYLE_REGEX);
                
                if (matches && matches.length > 0) {
                    results.push({
                        file: fullPath,
                        count: matches.length,
                        samples: matches.slice(0, 3) // Just a taste of the horror
                    });
                }
            }
        }
    }
    
    try {
        walk(dir);
    } catch (error) {
        console.error('Error scavenging:', error.message);
        return [];
    }
    
    return results;
}

function displayResults(results) {
    if (results.length === 0) {
        console.log('\n🎉 No inline styles found! You must be using CSS like a grown-up!');
        return;
    }
    
    console.log(`\n🔍 Found ${results.length} files with inline style crimes:`);
    console.log('=' .repeat(60));
    
    results.forEach((result, index) => {
        console.log(`\n${index + 1}. ${result.file}`);
        console.log(`   Style violations: ${result.count}`);
        
        if (result.samples.length > 0) {
            console.log('   Sample evidence:');
            result.samples.forEach(sample => {
                const trimmed = sample.length > 50 ? sample.substring(0, 47) + '...' : sample;
                console.log(`   • ${trimmed}`);
            });
        }
    });
    
    const totalCrimes = results.reduce((sum, r) => sum + r.count, 0);
    console.log(`\n📊 Total style violations: ${totalCrimes}`);
    console.log('💡 Tip: Consider using CSS classes. They're like reusable grocery bags for styles!');
}

// Main execution - no fancy CLI libraries, we're keeping it pure
const targetDir = process.argv[2] || '.';
console.log(`\n🕵️‍♂️ Style-Scavenger 3000 scanning: ${path.resolve(targetDir)}`);
console.log('Looking for inline styles (the web development equivalent of duct tape)...');

const results = findInlineStyles(targetDir);
displayResults(results);
