// 生成两个无包依赖的 Xcode 目标。两边用相同的 App Group、版本和天气操作。
function serialize(x, indent = '') {
  if (Array.isArray(x)) return '(' + x.map(y => serialize(y, indent) + ',').join(' ') + ')';
  if (typeof x !== 'object') return JSON.stringify(x);
  const pad = indent + '  ';
  const rows = Object.entries(x).map(([key, value]) => pad + key + ' = ' + serialize(value, pad) + ';');
  return '{\n' + rows.join('\n') + '\n' + indent + '}';
}

export function project(identifier) {
  const objects = {};
  let number = 0;
  const id = () => 'FC' + (++number).toString(16).toUpperCase().padStart(22, '0');
  const root = id();
  function add(isa, fields) {
    const key = id();
    objects[key] = { isa, ...fields };
    return key;
  }
  const file = (path, lastKnownFileType) => add('PBXFileReference', { path, lastKnownFileType, sourceTree: '<group>' });
  const group = (name, children) => add('PBXGroup', { name, children, sourceTree: '<group>' });
  const product = (path, explicitFileType) => add('PBXFileReference', {
    includeInIndex: 0, path, explicitFileType, sourceTree: 'BUILT_PRODUCTS_DIR',
  });
  const exe = product('OpenWorld.app', 'wrapper.application');
  const widget = product('OpenWorldWidget.appex', 'wrapper.app-extension');
  const products = group('Products', [exe, widget]);
  const swift = name => file(name + '.swift', 'sourcecode.swift');
  const shared = [swift('Scenery'), swift('ChangeWeather')];
  const main = [swift('Phone'), swift('OpenWorld')], extension = [swift('Corner')];
  const assets = [file('Harbor.html', 'text.html'), file('Assets.xcassets', 'folder.assetcatalog'),
    file('NOTICE', 'text'), file('LICENSE', 'text')];
  const preview = file('Preview.png', 'image.png');
  const mainGroup = group('OpenWorld', [
    group('App', main), group('Widget', extension), group('Shared', shared),
    group('Resources', [...assets, preview, file('Island.plist', 'text.plist.xml'), file('Widget.plist', 'text.plist.xml'),
      file('Island.entitlements', 'text.plist.entitlements')]), products,
  ]);
  const entry = (fileRef, settings) => add('PBXBuildFile', { fileRef, ...(settings && { settings }) });
  const phase = (kind, list) => add('PBX' + kind + 'BuildPhase', {
    buildActionMask: 2147483647, files: list.map(f => entry(f)), runOnlyForDeploymentPostprocessing: 0,
  });
  function configurations(settings) {
    const buildConfigurations = ['Debug', 'Release'].map(name => add('XCBuildConfiguration', {
      name, buildSettings: { ...settings, SWIFT_OPTIMIZATION_LEVEL: name === 'Debug' ? '-Onone' : '-O' },
    }));
    return add('XCConfigurationList', { buildConfigurations, defaultConfigurationIsVisible: 0, defaultConfigurationName: 'Release' });
  }
  const buildConfigurationList = configurations({
    IPHONEOS_DEPLOYMENT_TARGET: '17.0', SDKROOT: 'iphoneos', SUPPORTED_PLATFORMS: 'iphoneos iphonesimulator',
    CLANG_ENABLE_MODULES: 'YES', SWIFT_VERSION: '5.0', TARGETED_DEVICE_FAMILY: '1,2',
    MARKETING_VERSION: '1.0', CURRENT_PROJECT_VERSION: '1', SUPPORTS_MACCATALYST: 'NO',
  });
  const base = {
    PRODUCT_NAME: '$(TARGET_NAME)', CODE_SIGN_STYLE: 'Automatic', CODE_SIGN_ENTITLEMENTS: 'Island.entitlements',
    GENERATE_INFOPLIST_FILE: 'NO', SWIFT_EMIT_LOC_STRINGS: 'YES',
  };
  const corner = add('PBXNativeTarget', {
    name: 'OpenWorldWidget', productName: 'OpenWorldWidget', productReference: widget,
    productType: 'com.apple.product-type.app-extension',
    buildConfigurationList: configurations({
      ...base, PRODUCT_BUNDLE_IDENTIFIER: identifier + '.widget', INFOPLIST_FILE: 'Widget.plist',
      APPLICATION_EXTENSION_API_ONLY: 'YES', SKIP_INSTALL: 'YES',
      LD_RUNPATH_SEARCH_PATHS: '$(inherited) @executable_path/Frameworks @executable_path/../../Frameworks',
    }),
    buildPhases: [phase('Sources', [...shared, ...extension]), phase('Frameworks', []), phase('Resources', [preview])],
    buildRules: [], dependencies: [],
  });
  const proxy = add('PBXContainerItemProxy', {
    containerPortal: root, proxyType: 1, remoteGlobalIDString: corner, remoteInfo: 'OpenWorldWidget',
  });
  const embed = add('PBXCopyFilesBuildPhase', {
    name: 'Embed App Extensions', buildActionMask: 2147483647, dstPath: '', dstSubfolderSpec: 13,
    files: [entry(widget, { ATTRIBUTES: ['RemoveHeadersOnCopy'] })], runOnlyForDeploymentPostprocessing: 0,
  });
  const app = add('PBXNativeTarget', {
    name: 'OpenWorld', productName: 'OpenWorld', productReference: exe, productType: 'com.apple.product-type.application',
    buildConfigurationList: configurations({
      ...base, PRODUCT_BUNDLE_IDENTIFIER: identifier, INFOPLIST_FILE: 'Island.plist',
      LD_RUNPATH_SEARCH_PATHS: '$(inherited) @executable_path/Frameworks', ASSETCATALOG_COMPILER_APPICON_NAME: 'AppIcon',
    }),
    buildPhases: [phase('Sources', [...shared, ...main]), phase('Frameworks', []), phase('Resources', assets), embed],
    buildRules: [], dependencies: [add('PBXTargetDependency', { target: corner, targetProxy: proxy })],
  });
  objects[root] = {
    isa: 'PBXProject', compatibilityVersion: 'Xcode 14.0', developmentRegion: 'zh-Hans', knownRegions: ['zh-Hans', 'en', 'Base'],
    attributes: { BuildIndependentTargetsInParallel: 'YES' },
    mainGroup, productRefGroup: products, projectDirPath: '', projectRoot: '', hasScannedForEncodings: 0,
    targets: [app, corner], buildConfigurationList,
  };
  const text = '// !$*UTF8*$!\n' + serialize({ archiveVersion: 1, classes: {}, objectVersion: 56, objects, rootObject: root }) + '\n';
  const ref = `<BuildableReference BuildableIdentifier="primary" BlueprintIdentifier="${app}" BuildableName="OpenWorld.app" BlueprintName="OpenWorld" ReferencedContainer="container:OpenWorld.xcodeproj"/>`;
  const scheme = `<?xml version="1.0" encoding="UTF-8"?>
<Scheme version="1.7">
  <BuildAction parallelizeBuildables="YES" buildImplicitDependencies="YES">
    <BuildActionEntries>
      <BuildActionEntry buildForTesting="YES" buildForRunning="YES" buildForProfiling="YES" buildForArchiving="YES" buildForAnalyzing="YES">${ref}</BuildActionEntry>
    </BuildActionEntries>
  </BuildAction>
  <TestAction buildConfiguration="Debug"/>
  <LaunchAction buildConfiguration="Debug" launchStyle="0" useCustomWorkingDirectory="NO" allowLocationSimulation="NO">
    <BuildableProductRunnable runnableDebuggingMode="0">${ref}</BuildableProductRunnable>
  </LaunchAction>
  <ProfileAction buildConfiguration="Release">
    <BuildableProductRunnable runnableDebuggingMode="0">${ref}</BuildableProductRunnable>
  </ProfileAction>
  <AnalyzeAction buildConfiguration="Debug"/>
  <ArchiveAction buildConfiguration="Release" revealArchiveInOrganizer="YES"/>
</Scheme>
`;
  return { text, scheme };
}
