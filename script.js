// PIN code data organized by state/region
const pinCodeData = {
    "110": [ // Delhi
        "110000", "110001", "110002", "110003", "110004", "110005", "110006", "110007", "110008", "110009",
        "110010", "110011", "110012", "110013", "110014", "110015", "110016", "110017", "110018", "110019",
        "110020", "110021", "110022", "110023", "110024", "110025", "110026", "110027", "110028", "110029",
        "110030", "110031", "110032", "110033", "110034", "110035", "110036", "110037", "110038", "110039",
        "110040", "110041", "110042", "110043", "110044", "110045", "110046", "110047", "110048", "110049",
        "110050", "110051", "110052", "110053", "110054", "110055", "110056", "110057", "110058", "110059",
        "110060", "110061", "110062", "110063", "110064", "110065", "110066", "110067", "110068", "110069",
        "110070", "110071", "110072", "110073", "110074", "110075", "110076", "110077", "110078", "110079",
        "110080", "110081", "110082", "110083", "110084", "110085", "110086", "110087", "110088", "110089",
        "110090", "110091", "110092", "110093", "110094", "110095", "110096", "110097", "110098", "110100",
        "110101", "110102", "110103", "110104", "110105", "110106", "110107", "110108", "110109", "110110",
        "110112", "110113", "110114", "110115", "110116", "110117", "110118", "110119", "110120", "110121",
        "110122", "110124", "110125"
    ],
    "111": [ // Delhi NCR Extended
        "111105", "111111", "111112", "111113", "111114", "111119", "111120", "111121"
    ],
    "110-extended": [ // Delhi Extended Areas
        "110301", "110302", "110401", "110402", "110403", "110501", "110502", "110503", "110504", "110505",
        "110506", "110507", "110508", "110509", "110510", "110511", "110512", "110601", "110602", "110603",
        "110604", "110605", "110606", "110607", "110608", "110609"
    ],
    "120": [ // Haryana
        "120001", "120002"
    ],
    "121": [ // Haryana Extended
        "121000", "121001", "121002", "121003", "121004", "121005", "121006", "121007", "121008", "121009",
        "121010", "121011", "121012", "121013", "121014", "121015", "121101", "121206"
    ],
    "122": [ // Haryana & Punjab Border
        "122000", "122001", "122002", "122003", "122004", "122005", "122006", "122007", "122008", "122009",
        "122010", "122011", "122012", "122013", "122014", "122015", "122016", "122017", "122018", "122019",
        "122020", "122021", "122022", "122050", "122051", "122052", "122053", "122055", "122098", "122100",
        "122101", "122102", "122203", "122206", "122208", "122209", "122210", "122211", "122213", "122214",
        "122215", "122216", "122217", "122218", "122219", "122220", "122223", "122224", "122225", "122226",
        "122227", "122228", "122229", "122230", "122231", "122232", "122233", "122234", "122505"
    ],
    "123": [ // Punjab
        "123503", "123504", "123505", "123506", "123507", "123508"
    ],
    "201": [ // Uttar Pradesh
        "201001", "201002", "201003", "201004", "201005", "201006", "201007", "201008", "201009", "201010",
        "201011", "201012", "201013", "201014", "201301", "201302", "201303", "201304", "201305", "201306",
        "201307", "201308", "201309", "201310", "201311"
    ]
};

// Sample data for demonstration (keeping original for backward compatibility)
const samplePinCodes = `110000
110001
110002
110003
110004
110005
110006
110007
110008
110009
110010
110011
110012
110013
110014
110015
110016
110017
110018
110019
110020
110021
110022
110023
110024
110025
110026
110027
110028
110029
110030
110031
110032
110033
110034
110035
110036
110037
110038
110039
110040
110041
110042
110043
110044
110045
110046
110047
110048
110049
110050
110051
110052
110053
110054
110055
110056
110057
110058
110058
110059
110060
110061
110062
110063
110064
110065
110066
110067
110068
110069
110070
110071
110072
110073
110074
110075
110076
110077
110078
110079
110080
110081
110082
110083
110084
110085
110086
110087
110088
110089
110090
110091
110092
110093
110094
110095
110096
110097
110098
110100
110101
110102
110103
110104
110105
110106
110107
110108
110109
110110
110112
110113
110114
110115
110116
110117
110118
110119
110120
110121
110122
110124
110125
110301
110302
110401
110402
110403
110501
110502
110503
110504
110505
110506
110507
110508
110509
110510
110511
110512
110601
110602
110603
110604
110605
110606
110607
110608
110609
111105
111111
111112
111113
111114
111119
111120
111121
120001
120002
121000
121001
121002
121003
121004
121005
121006
121007
121008
121009
121010
121011
121012
121013
121014
121015
121101
121206
122000
122001
122002
122003
122004
122005
122006
122007
122008
122009
122010
122011
122012
122013
122014
122015
122016
122017
122018
122019
122020
122021
122022
122050
122051
122052
122053
122055
122098
122100
122101
122102
122203
122206
122208
122209
122210
122211
122213
122214
122215
122216
122217
122218
122219
122220
122223
122224
122225
122226
122227
122228
122229
122230
122231
122232
122233
122234
122505
123503
123504
123505
123506
123507
123508
201001
201002
201003
201004
201005
201006
201007
201008
201009
201010
201011
201012
201013
201014
201301
201302
201303
201304
201305
201306
201307
201308
201309
201310
201311`;

class PinCodeRegexGenerator {
    constructor() {
        this.initializeElements();
        this.attachEventListeners();
        this.updateStats();
    }

    initializeElements() {
        this.pinCodesTextarea = document.getElementById('pinCodes');
        this.generateBtn = document.getElementById('generateRegex');
        this.clearBtn = document.getElementById('clearInput');
        this.sampleBtn = document.getElementById('sampleData');
        this.regexResult = document.getElementById('regexResult');
        this.copyBtn = document.getElementById('copyRegex');
        this.totalCount = document.getElementById('totalCount');
        this.uniqueCount = document.getElementById('uniqueCount');
        this.explanation = document.getElementById('explanation');
        this.stateSelect = document.getElementById('stateSelect');
        this.loadByStateBtn = document.getElementById('loadByState');
    }

    attachEventListeners() {
        this.generateBtn.addEventListener('click', () => this.generateRegex());
        this.clearBtn.addEventListener('click', () => this.clearInput());
        this.sampleBtn.addEventListener('click', () => this.loadSampleData());
        this.copyBtn.addEventListener('click', () => this.copyToClipboard());
        this.pinCodesTextarea.addEventListener('input', () => {
            this.updateStats();
            // Reset All India flag when user manually types
            this.isAllIndiaSelection = false;
        });
        this.loadByStateBtn.addEventListener('click', () => this.loadByState());
        
        // Generate regex on Enter (Ctrl/Cmd + Enter)
        this.pinCodesTextarea.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                this.generateRegex();
            }
        });

        // Auto-load when "All India" is selected
        this.stateSelect.addEventListener('change', () => {
            const selectedValues = Array.from(this.stateSelect.selectedOptions).map(option => option.value);
            if (selectedValues.includes('all')) {
                // Deselect other options if "All India" is selected
                Array.from(this.stateSelect.options).forEach(option => {
                    if (option.value !== 'all') {
                        option.selected = false;
                    }
                });
            } else if (selectedValues.length > 0) {
                // Deselect "All India" if other options are selected
                const allOption = this.stateSelect.querySelector('option[value="all"]');
                if (allOption) allOption.selected = false;
            }
        });
    }

    getPinCodes() {
        return this.pinCodesTextarea.value
            .split('\n')
            .map(code => code.trim())
            .filter(code => code.length > 0);
    }

    getUniquePinCodes() {
        const codes = this.getPinCodes();
        return [...new Set(codes)];
    }

    updateStats() {
        const allCodes = this.getPinCodes();
        const uniqueCodes = this.getUniquePinCodes();
        
        this.totalCount.textContent = allCodes.length;
        this.uniqueCount.textContent = uniqueCodes.length;
    }

    validatePinCodes(codes) {
        const errors = [];
        const pinCodePattern = /^[1-9][0-9]{5}$/; // Indian PIN code format: first digit 1-9, followed by 5 digits
        
        codes.forEach((code, index) => {
            if (!pinCodePattern.test(code)) {
                errors.push(`Line ${index + 1}: "${code}" is not a valid Indian PIN code (first digit must be 1-9)`);
            }
        });
        
        return errors;
    }

    generateRegex() {
        const codes = this.getUniquePinCodes();
        
        if (codes.length === 0) {
            this.showError('Please enter at least one pin code.');
            return;
        }

        // Validate pin codes
        const validationErrors = this.validatePinCodes(codes);
        if (validationErrors.length > 0) {
            this.showError('Invalid pin codes found:\n' + validationErrors.slice(0, 5).join('\n') + 
                          (validationErrors.length > 5 ? `\n... and ${validationErrors.length - 5} more` : ''));
            return;
        }

        this.generateBtn.classList.add('loading');
        
        setTimeout(() => {
            try {
                const regex = this.createOptimizedRegex(codes);
                this.regexResult.value = regex;
                this.updateExplanation(codes, regex);
                this.generateBtn.classList.remove('loading');
                this.regexResult.parentElement.classList.add('success-flash');
                
                setTimeout(() => {
                    this.regexResult.parentElement.classList.remove('success-flash');
                }, 600);
            } catch (error) {
                this.generateBtn.classList.remove('loading');
                this.showError('Error generating regex: ' + error.message);
            }
        }, 100);
    }

    createOptimizedRegex(codes) {
        if (codes.length === 1) {
            return `^${codes[0]}$`;
        }

        // Check if this is an explicit "All India" selection from dropdown
        if (this.isAllIndiaSelection) {
            return `^[1-9][0-9]{5}$`;
        }

        // Try to find patterns and optimize for all other cases
        const optimized = this.optimizeRegexPattern(codes);
        if (optimized) {
            return `^(?:${optimized})$`;
        }

        // Fallback to simple alternation
        const escapedCodes = codes.map(code => code.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
        return `^(?:${escapedCodes.join('|')})$`;
    }

    isAllIndiaPattern(codes) {
        // Check if we have codes from multiple major regions across India
        const prefixes = [...new Set(codes.map(code => code.substring(0, 3)))];
        const allDataPrefixes = [...new Set(this.getAllPinCodes().map(code => code.substring(0, 3)))];
        
        // If we have most of the prefixes from our data, consider it "All India"
        const coverage = prefixes.length / allDataPrefixes.length;
        
        // Also check if total codes is a large percentage of all available codes
        const totalCoverage = codes.length / this.getAllPinCodes().length;
        
        // Consider it "All India" if we have high coverage
        return coverage >= 0.7 || totalCoverage >= 0.8;
    }

    optimizeRegexPattern(codes) {
        // Advanced pattern optimization for compact regex
        const prefixGroups = this.groupByPrefix(codes);
        const optimizedParts = [];

        for (const [prefix, suffixes] of Object.entries(prefixGroups)) {
            if (suffixes.length === 1) {
                optimizedParts.push(prefix + suffixes[0]);
            } else {
                const compactSuffix = this.createCompactPattern(suffixes, prefix.length);
                optimizedParts.push(prefix + compactSuffix);
            }
        }

        return optimizedParts.join('|');
    }

    groupByPrefix(codes) {
        const groups = {};
        
        // Try different prefix lengths and choose the most efficient
        for (let prefixLength = 2; prefixLength <= 4; prefixLength++) {
            const tempGroups = {};
            codes.forEach(code => {
                const prefix = code.substring(0, prefixLength);
                if (!tempGroups[prefix]) {
                    tempGroups[prefix] = [];
                }
                tempGroups[prefix].push(code.substring(prefixLength));
            });
            
            // Use this grouping if it's efficient
            if (Object.keys(tempGroups).length <= codes.length * 0.6) {
                return tempGroups;
            }
        }
        
        // Fallback to 3-digit prefixes
        codes.forEach(code => {
            const prefix = code.substring(0, 3);
            if (!groups[prefix]) {
                groups[prefix] = [];
            }
            groups[prefix].push(code.substring(3));
        });
        
        return groups;
    }

    createCompactPattern(suffixes, prefixLength) {
        const uniqueSuffixes = [...new Set(suffixes)].sort();
        
        if (uniqueSuffixes.length === 1) {
            return uniqueSuffixes[0];
        }

        // For 3-digit suffixes, create range-based patterns
        if (prefixLength <= 3 && uniqueSuffixes.every(s => s.length === 3)) {
            return this.createRangePattern(uniqueSuffixes);
        }

        // For other cases, try to find digit patterns
        return this.createDigitPattern(uniqueSuffixes);
    }

    createRangePattern(suffixes) {
        const patterns = [];
        const grouped = this.groupConsecutiveRanges(suffixes);
        
        for (const group of grouped) {
            if (group.length === 1) {
                patterns.push(group[0]);
            } else if (group.length <= 3) {
                patterns.push(group.join('|'));
            } else {
                // Create range pattern for consecutive numbers
                const rangePattern = this.createConsecutivePattern(group);
                patterns.push(rangePattern);
            }
        }
        
        return patterns.length === 1 ? patterns[0] : `(?:${patterns.join('|')})`;
    }

    createDigitPattern(suffixes) {
        // Group by first digit position patterns
        const digitGroups = {};
        
        suffixes.forEach(suffix => {
            const firstDigit = suffix[0];
            if (!digitGroups[firstDigit]) {
                digitGroups[firstDigit] = [];
            }
            digitGroups[firstDigit].push(suffix.substring(1));
        });

        const patterns = [];
        
        for (const [firstDigit, remainders] of Object.entries(digitGroups)) {
            if (remainders.length === 1) {
                patterns.push(firstDigit + remainders[0]);
            } else {
                const uniqueRemainders = [...new Set(remainders)];
                if (uniqueRemainders.length <= 5) {
                    patterns.push(firstDigit + `(?:${uniqueRemainders.join('|')})`);
                } else {
                    // Create more compact sub-patterns
                    const subPattern = this.createSubDigitPattern(uniqueRemainders);
                    patterns.push(firstDigit + subPattern);
                }
            }
        }
        
        return patterns.length === 1 ? patterns[0] : `(?:${patterns.join('|')})`;
    }

    createSubDigitPattern(remainders) {
        if (remainders.length <= 3) {
            return `(?:${remainders.join('|')})`;
        }

        // Try to create range patterns for 2-digit remainders
        if (remainders.every(r => r.length === 2)) {
            return this.create2DigitRangePattern(remainders);
        }

        return `(?:${remainders.join('|')})`;
    }

    create2DigitRangePattern(remainders) {
        const numbers = remainders.map(r => parseInt(r)).sort((a, b) => a - b);
        const ranges = [];
        let start = numbers[0];
        let end = numbers[0];

        for (let i = 1; i < numbers.length; i++) {
            if (numbers[i] === end + 1) {
                end = numbers[i];
            } else {
                ranges.push(this.formatRange(start, end));
                start = end = numbers[i];
            }
        }
        ranges.push(this.formatRange(start, end));

        return ranges.length === 1 ? ranges[0] : `(?:${ranges.join('|')})`;
    }

    formatRange(start, end) {
        if (start === end) {
            return start.toString().padStart(2, '0');
        }
        
        if (end - start <= 2) {
            const nums = [];
            for (let i = start; i <= end; i++) {
                nums.push(i.toString().padStart(2, '0'));
            }
            return nums.join('|');
        }

        // Create range notation like [0-9] for single digits
        const startStr = start.toString().padStart(2, '0');
        const endStr = end.toString().padStart(2, '0');
        
        if (startStr[0] === endStr[0]) {
            const firstDigit = startStr[0];
            const startSecond = parseInt(startStr[1]);
            const endSecond = parseInt(endStr[1]);
            
            if (endSecond - startSecond >= 3) {
                return `${firstDigit}[${startSecond}-${endSecond}]`;
            }
        }
        
        return `(?:${startStr}|${endStr})`;
    }

    groupConsecutiveRanges(suffixes) {
        const numbers = suffixes.map(s => parseInt(s)).sort((a, b) => a - b);
        const groups = [];
        let currentGroup = [numbers[0].toString().padStart(3, '0')];

        for (let i = 1; i < numbers.length; i++) {
            if (numbers[i] === numbers[i-1] + 1) {
                currentGroup.push(numbers[i].toString().padStart(3, '0'));
            } else {
                groups.push(currentGroup);
                currentGroup = [numbers[i].toString().padStart(3, '0')];
            }
        }
        groups.push(currentGroup);

        return groups;
    }

    createConsecutivePattern(group) {
        const start = parseInt(group[0]);
        const end = parseInt(group[group.length - 1]);
        
        // For ranges like 000-009, use 0[0-9]
        if (start < 10 && end < 10) {
            return `0[${start}-${end}]`;
        }
        
        // For ranges like 010-019, use 01[0-9]
        if (Math.floor(start / 10) === Math.floor(end / 10)) {
            const tens = Math.floor(start / 10);
            const startUnits = start % 10;
            const endUnits = end % 10;
            return `${tens.toString().padStart(2, '0')}[${startUnits}-${endUnits}]`;
        }
        
        // For complex ranges, use alternation
        return group.join('|');
    }

    updateExplanation(codes, regex) {
        const codeCount = codes.length;
        const regexLength = regex.length;
        
        let explanation = `<strong>Pattern Analysis:</strong><br>`;
        
        // Check if this is the All India pattern
        if (regex === `^[1-9][0-9]{5}$`) {
            explanation += `• Matches <strong>ALL INDIAN PIN CODES</strong><br>`;
            explanation += `• Universal pattern for Indian postal codes<br>`;
            explanation += `• First digit: 1-9 (postal circles)<br>`;
            explanation += `• Next 5 digits: 0-9 (specific locations)<br>`;
            explanation += `• Extremely compact and efficient<br>`;
            
            explanation += `<br><strong>Coverage:</strong><br>`;
            explanation += `• Covers all 9 postal circles of India<br>`;
            explanation += `• Matches approximately 19,000+ active PIN codes<br>`;
            explanation += `• Future-proof for new PIN codes<br>`;
        } else {
            // Regular specific PIN codes explanation
            explanation += `• Matches exactly ${codeCount} unique PIN code${codeCount > 1 ? 's' : ''}<br>`;
            explanation += `• Pattern length: ${regexLength} characters<br>`;
            explanation += `• Uses anchors (^ and $) to match complete PIN codes only<br>`;
            
            if (regex.includes('(?:')) {
                explanation += `• Uses non-capturing groups for optimization<br>`;
            }
            
            if (regex.includes('|')) {
                const alternations = regex.split('|').length;
                explanation += `• Contains ${alternations} alternation${alternations > 1 ? 's' : ''} (OR conditions)<br>`;
            }

            // Analyze PIN code distribution
            const prefixStats = this.analyzePrefixes(codes);
            if (Object.keys(prefixStats).length > 0) {
                explanation += `<br><strong>Geographic Distribution:</strong><br>`;
                Object.entries(prefixStats).forEach(([prefix, count]) => {
                    const stateName = this.getStateNameFromPrefix(prefix);
                    explanation += `• ${prefix}xxx: ${count} codes (${stateName})<br>`;
                });
            }
        }

        explanation += `<br><strong>Usage:</strong><br>`;
        if (regex === `^[1-9][0-9]{5}$`) {
            explanation += `This regex validates ANY Indian PIN code. Perfect for general PIN code validation across all of India.`;
        } else {
            explanation += `This regex will match any of your specified PIN codes exactly. `;
            explanation += `Use it in your application to validate if an entered PIN code is in your list.`;
        }

        this.explanation.innerHTML = explanation;
    }

    analyzePrefixes(codes) {
        const prefixStats = {};
        codes.forEach(code => {
            const prefix = code.substring(0, 3);
            prefixStats[prefix] = (prefixStats[prefix] || 0) + 1;
        });
        return prefixStats;
    }

    getStateNameFromPrefix(prefix) {
        const prefixToState = {
            '110': 'Delhi',
            '111': 'Delhi NCR',
            '120': 'Haryana',
            '121': 'Haryana',
            '122': 'Haryana/Punjab',
            '123': 'Punjab',
            '201': 'Uttar Pradesh'
        };
        return prefixToState[prefix] || 'Other Region';
    }

    clearInput() {
        this.pinCodesTextarea.value = '';
        this.regexResult.value = '';
        this.explanation.innerHTML = 'Enter pin codes and generate regex to see explanation.';
        this.isAllIndiaSelection = false; // Reset the flag
        this.updateStats();
    }

    loadSampleData() {
        this.pinCodesTextarea.value = samplePinCodes;
        this.isAllIndiaSelection = false; // Reset flag for sample data
        this.updateStats();
        // Auto-generate regex for sample data
        setTimeout(() => this.generateRegex(), 100);
    }

    loadByState() {
        const selectedValues = Array.from(this.stateSelect.selectedOptions).map(option => option.value);
        
        if (selectedValues.length === 0) {
            this.showError('Please select at least one state or region.');
            return;
        }

        let allPinCodes = [];
        let isAllIndia = false;

        if (selectedValues.includes('all')) {
            // For "All India", we'll generate the simple pattern directly
            isAllIndia = true;
            allPinCodes = this.getAllPinCodes();
        } else {
            // Load pin codes from selected states
            selectedValues.forEach(stateCode => {
                if (pinCodeData[stateCode]) {
                    allPinCodes = allPinCodes.concat(pinCodeData[stateCode]);
                }
                // Handle Delhi extended areas
                if (stateCode === '110' && pinCodeData['110-extended']) {
                    allPinCodes = allPinCodes.concat(pinCodeData['110-extended']);
                }
            });
        }

        // Remove duplicates and sort
        const uniquePinCodes = [...new Set(allPinCodes)].sort();
        
        // Load into textarea
        this.pinCodesTextarea.value = uniquePinCodes.join('\n');
        this.updateStats();

        // Show success message
        const stateNames = selectedValues.includes('all') ? 
            ['All India'] : 
            selectedValues.map(code => this.getStateName(code));
        
        this.showSuccess(`Loaded ${uniquePinCodes.length} PIN codes from: ${stateNames.join(', ')}`);

        // Store flag for regex generation
        this.isAllIndiaSelection = isAllIndia;

        // Auto-generate regex
        setTimeout(() => this.generateRegex(), 300);
    }

    getAllPinCodes() {
        let allCodes = [];
        Object.values(pinCodeData).forEach(codes => {
            allCodes = allCodes.concat(codes);
        });
        return allCodes;
    }

    getStateName(stateCode) {
        const stateNames = {
            '110': 'Delhi',
            '111': 'Delhi NCR Extended',
            '120': 'Haryana',
            '121': 'Haryana Extended',
            '122': 'Haryana & Punjab Border',
            '123': 'Punjab',
            '201': 'Uttar Pradesh'
        };
        return stateNames[stateCode] || stateCode;
    }

    async copyToClipboard() {
        if (!this.regexResult.value) {
            this.showError('No regex to copy. Generate a regex first.');
            return;
        }

        try {
            await navigator.clipboard.writeText(this.regexResult.value);
            this.copyBtn.textContent = '✓';
            this.copyBtn.style.background = '#28a745';
            
            setTimeout(() => {
                this.copyBtn.textContent = '📋';
                this.copyBtn.style.background = '#667eea';
            }, 2000);
        } catch (err) {
            // Fallback for older browsers
            this.regexResult.select();
            document.execCommand('copy');
            this.showSuccess('Regex copied to clipboard!');
        }
    }

    showError(message) {
        alert('❌ ' + message);
    }

    showSuccess(message) {
        // Create a temporary success message
        const successDiv = document.createElement('div');
        successDiv.textContent = '✅ ' + message;
        successDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #28a745;
            color: white;
            padding: 15px 20px;
            border-radius: 5px;
            z-index: 1000;
            font-weight: bold;
        `;
        
        document.body.appendChild(successDiv);
        
        setTimeout(() => {
            document.body.removeChild(successDiv);
        }, 3000);
    }
}

// Initialize the application when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PinCodeRegexGenerator();
});

// Add some utility functions for potential future enhancements
const Utils = {
    // Validate if a string is a valid pin code
    isValidPinCode(code) {
        return /^[1-9][0-9]{5}$/.test(code.trim());
    },
    
    // Format pin codes for display
    formatPinCode(code) {
        return code.trim().padStart(6, '0');
    },
    
    // Get pin code statistics
    getStats(codes) {
        const stats = {
            total: codes.length,
            unique: new Set(codes).size,
            shortest: Math.min(...codes.map(c => c.length)),
            longest: Math.max(...codes.map(c => c.length)),
            prefixes: {}
        };
        
        codes.forEach(code => {
            const prefix = code.substring(0, 3);
            stats.prefixes[prefix] = (stats.prefixes[prefix] || 0) + 1;
        });
        
        return stats;
    }
};
